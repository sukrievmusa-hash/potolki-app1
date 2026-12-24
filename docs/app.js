(()=>{var og=Object.defineProperty;var zd=(n,t)=>{for(var e in t)og(n,e,{get:t[e],enumerable:!0})};var Fn={url:"https://qvguiecmgleynqorexcs.supabase.co",key:"sb_publishable_haH_EDsmmeZCeEcV1f8yfw_Mzj_74NO"};var xo={};zd(xo,{R1:()=>le,angleAt:()=>Si,area:()=>sn,bbox:()=>Qe,centroid:()=>Gs,dist:()=>Ee,edgeDist:()=>Ws,fmt:()=>Xn,fmt2:()=>In,inside:()=>Ge,money:()=>cg,nearSeg:()=>hi,normalize:()=>fh,num:()=>hg,perim:()=>xs,ray:()=>ph,sarea:()=>dh,segX:()=>go,setDiag:()=>_o,setWall:()=>Wr,shapes:()=>mh,valid:()=>Gi,wlen:()=>ke});var le=n=>Math.round(n*10)/10,Xn=(n,t=1)=>{let e=10**t;return String(Math.round(n*e)/e).replace(".",",")},In=n=>n.toFixed(2).replace(".",","),cg=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g," "),hg=n=>{let t=parseFloat(String(n).replace(/\s/g,"").replace(",","."));return isFinite(t)?t:NaN},Ee=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]),dh=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length];t+=i[0]*s[1]-s[0]*i[1]}return t/2},sn=n=>Math.abs(dh(n))/1e4,xs=n=>n.reduce((t,e,i)=>t+Ee(e,n[(i+1)%n.length]),0)/100,ke=(n,t)=>Ee(n[t],n[(t+1)%n.length]);function Qe(n){let t=1e9,e=1e9,i=-1e9,s=-1e9;for(let[r,a]of n)t=Math.min(t,r),e=Math.min(e,a),i=Math.max(i,r),s=Math.max(s,a);return{x0:t,y0:e,x1:i,y1:s,w:i-t,h:s-e}}function fh(n){return n=n.map(t=>[le(t[0]),le(t[1])]),dh(n)<0?[n[0],...n.slice(1).reverse()]:n}function Si(n,t){let e=n.length,i=n[(t-1+e)%e],s=n[t],r=n[(t+1)%e],a=Math.atan2(i[1]-s[1],i[0]-s[0]),o=Math.atan2(r[1]-s[1],r[0]-s[0]),l=(a-o)*180/Math.PI;return l=(l%360+360)%360,l}function Ge(n,t,e){let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let[a,o]=n[s],[l,c]=n[r];o>e!=c>e&&t<(l-a)*(e-o)/(c-o)+a&&(i=!i)}return i}function go(n,t,e,i){let s=(r,a,o)=>(a[0]-r[0])*(o[1]-r[1])-(a[1]-r[1])*(o[0]-r[0]);return s(n,t,e)*s(n,t,i)<-1e-6&&s(e,i,n)*s(e,i,t)<-1e-6}function Gi(n){let t=n.length;if(t<3||sn(n)<.05)return!1;for(let e=0;e<t;e++){if(ke(n,e)<1)return!1;for(let i=e+1;i<t;i++)if(go(n[e],n[(e+1)%t],n[i],n[(i+1)%t]))return!1}return!0}function Gs(n){let t=0,e=0,i=0;for(let l=0;l<n.length;l++){let c=n[l],h=n[(l+1)%n.length],d=c[0]*h[1]-h[0]*c[1];i+=d,t+=(c[0]+h[0])*d,e+=(c[1]+h[1])*d}let s=[t/(3*i),e/(3*i)];if(Ge(n,...s))return s;let r=Qe(n),a=s,o=-1;for(let l=1;l<12;l++)for(let c=1;c<12;c++){let h=[r.x0+r.w*l/12,r.y0+r.h*c/12];if(Ge(n,...h)){let d=Ws(n,...h);d>o&&(o=d,a=h)}}return a}function hi(n,t,e,i){let s=i[0]-e[0],r=i[1]-e[1],a=s*s+r*r||1,o=((n-e[0])*s+(t-e[1])*r)/a;o=Math.max(0,Math.min(1,o));let l=[e[0]+s*o,e[1]+r*o];return{d:Math.hypot(n-l[0],t-l[1]),t:o,q:l}}function Ws(n,t,e){let i=1e9;for(let s=0;s<n.length;s++)i=Math.min(i,hi(t,e,n[s],n[(s+1)%n.length]).d);return i}function ph(n,t,e,i,s){let r=1/0;for(let a=0;a<n.length;a++){let o=n[a],l=n[(a+1)%n.length],c=l[0]-o[0],h=l[1]-o[1],d=i*h-s*c;if(Math.abs(d)<1e-9)continue;let u=((o[0]-t)*h-(o[1]-e)*c)/d,f=((o[0]-t)*s-(o[1]-e)*i)/d;u>=-1e-6&&f>=-1e-6&&f<=1+1e-6&&(r=Math.min(r,Math.max(0,u)))}return r}function Wr(n,t,e){let i=n.length,s=n[t],r=n[(t+1)%i],a=Ee(s,r),o=(r[0]-s[0])/a,l=(r[1]-s[1])/a,c=o*(e-a),h=l*(e-a),d=f=>{let g=n.map(x=>[...x]);for(let x=1;x<=f;x++){let p=g[(t+x)%i];p[0]+=c,p[1]+=h}return g};for(let f=1;f<i-1;f++){let g=n[(t+f)%i],x=n[(t+f+1)%i],p=Ee(g,x);if(Math.abs(o*(x[1]-g[1])-l*(x[0]-g[0]))/p<.02){let v=d(f);return Gi(v)&&(v[(t+f+1)%i][0]-v[(t+f)%i][0])*(x[0]-g[0])+(v[(t+f+1)%i][1]-v[(t+f)%i][1])*(x[1]-g[1])>0?v:null}}let u=d(1);return Gi(u)?u:null}function _o(n,t,e,i){let s=n.length,r=n.map(u=>[...u]),a=n.map((u,f)=>[f,(f+1)%s,ke(n,f)]);t.forEach((u,f)=>{(f===e||u.fixed)&&a.push([u.a,u.b,f===e?i:u.fixed])});for(let u=0;u<2e4;u++){let f=0;for(let[g,x,p]of a){let m=r[g],v=r[x],b=Ee(m,v)||1e-6,y=(b-p)/b/2;f=Math.max(f,Math.abs(b-p));let A=(v[0]-m[0])*y,E=(v[1]-m[1])*y;m[0]+=A,m[1]+=E,v[0]-=A,v[1]-=E}if(f<.02)break;if(u==19999&&f>.3)return null}let o=Math.atan2(n[1][1]-n[0][1],n[1][0]-n[0][0])-Math.atan2(r[1][1]-r[0][1],r[1][0]-r[0][0]),l=Math.cos(o),c=Math.sin(o),h=[...r[0]],d=r.map(u=>{let f=u[0]-h[0],g=u[1]-h[1];return[n[0][0]+f*l-g*c,n[0][1]+f*c+g*l]});return Gi(d)?d:null}var mh={rect:(n,t)=>[[0,0],[n,0],[n,t],[0,t]],L:(n,t,e,i)=>[[0,0],[n,0],[n,t-i],[n-e,t-i],[n-e,t],[0,t]],cut:(n,t,e,i)=>[[0,0],[n,0],[n,t],[e,t],[0,t-i]]};var Ao={};zd(Ao,{ALLOW:()=>$r,CAT:()=>vo,COLORS:()=>$s,FLOATW:()=>gh,GROUPS:()=>Xr,K:()=>Xe,MAT:()=>bo,PROF:()=>Xs,ROLLS:()=>yo,SHRINK:()=>Hd,TEX:()=>Wi,V:()=>_h,bom:()=>To,colorName:()=>Zr,cut:()=>Jr,gridItems:()=>jr,groupsOf:()=>wo,isLamp:()=>Gd,itemLen:()=>rn,itemName:()=>Ys,lampCount:()=>vh,newProject:()=>Yr,newRoom:()=>So,newVariant:()=>Vd,pArea:()=>qs,prefs:()=>Mo,spec:()=>Eo,totalW:()=>xh,uid:()=>qr,watt:()=>$i});var vo=[["Споты",[{t:"gx53",n:"Спот GX53 встраиваемый",s:"Ø75 мм · 8 Вт",d:7.5,w:8,g:"spots"},{t:"surf",n:"Спот накладной Ø80",s:"Ø80 мм · 7 Вт",d:8,w:7,g:"spots"},{t:"mr16",n:"Спот поворотный MR16",s:"Ø90 мм · 7 Вт",d:9,w:7,g:"spots"},{t:"dbl",n:"Спот двойной",s:"170×90 мм · 2×7 Вт",d:17,w:14,g:"spots"}]],["Люстры и панели",[{t:"chand",n:"Люстра Ø600",s:"Ø600 мм · 60 Вт",d:60,w:60,g:"chand",size:1},{t:"pend",n:"Подвесной светильник",s:"Ø300 мм · 15 Вт",d:30,w:15,g:"chand",size:1},{t:"panel",n:"Панель 600×600",s:"600×600 мм · 36 Вт",d:60,w:36,g:"panels",size:1}]],["Треки",[{t:"trin",n:"Магнитный трек встраиваемый",s:"ширина 25 мм",lin:1,d:2.5},{t:"tron",n:"Магнитный трек накладной",s:"ширина 30 мм",lin:1,d:3},{t:"trl",n:"Трековый светильник",s:"Ø60 мм · 10 Вт · ставится на трек",d:6,w:10,g:"tracks"}]],["Световые линии",[{t:"l35",n:"Световая линия 35 мм",s:"12 Вт/м",lin:1,d:3.5,wm:12,g:"lines"},{t:"l50",n:"Световая линия 50 мм",s:"14 Вт/м",lin:1,d:5,wm:14,g:"lines"}]],["Карнизы",[{t:"niche",n:"Скрытый карниз (ниша)",s:"ниша 120 мм",lin:1,d:12,g:"back"},{t:"corn",n:"Потолочный карниз",s:"2 ряда",lin:1,d:6}]],["Прочее",[{t:"vent",n:"Вентиляция Ø100",s:"Ø100 мм",d:10},{t:"fire",n:"Пожарный датчик",s:"Ø100 мм",d:10},{t:"pipe",n:"Обход трубы Ø32",s:"труба через полотно",d:3.2}]]],Xe={};vo.forEach(([n,t])=>t.forEach(e=>{Xe[e.t]=e,e.grp=n}));var Xr={spots:"Споты",chand:"Люстры и подвесы",panels:"Панели",tracks:"Трековые",lines:"Линии",back:"Подсветка"},$s=[["Белый","#ffffff"],["Слоновая кость","#f0eadb"],["Светло-серый","#d5d6dd"],["Серый","#84868f"],["Чёрный","#1b1d20"],["Синий","#2c4386"]],Wi={mat:"Матовое",satin:"Сатин",gloss:"Глянец"},Xs={wall:"Стеновой",shadow:"Теневой",float:"Парящий"},yo=[3.2,3.6,4,5],bo={pvc:"ПВХ плёнка",fab:"Ткань"},Hd=8,Mo={shrink:()=>null},$r=15,gh=9.6,qr=()=>Math.random().toString(36).slice(2,9),Vd=n=>({id:qr(),name:n,items:[],tex:"mat",color:"#ffffff",roll:3.2,prof:"wall",price:0,offer:!0}),So=(n,t)=>{let e=Vd("Вариант 1");return{id:qr(),name:n,h:270,pts:t||[[0,0],[400,0],[400,350],[0,350]],windows:[],diags:[],variants:[e],active:e.id,choice:null}},Yr=n=>({id:qr(),name:n,created:Date.now(),updated:Date.now(),rooms:[So("Комната 1")],mode:"rooms",total:0,client:"",phone:""}),_h=n=>n.variants.find(t=>t.id===n.active)||n.variants[0],rn=n=>Ee([n.x1,n.y1],[n.x2,n.y2]),Zr=n=>($s.find(t=>t[1]===n)||["Свой цвет "+n])[0],Gd=n=>!!(Xe[n.t].w||Xe[n.t].wm),$i=n=>Xe[n.t].wm?Xe[n.t].wm*rn(n)/100:n.w??Xe[n.t].w??0;function xh(n,t){return t.items.reduce((e,i)=>e+$i(i),0)+(t.prof==="float"?xs(n.pts)*gh:0)}function wo(n){let t=new Set(n.items.map(e=>Xe[e.t].g).filter(Boolean));return n.prof==="float"&&t.add("back"),Object.keys(Xr).filter(e=>t.has(e))}function Jr(n,t){let e=Qe(n.pts),i=t.mat==="fab",s=Mo.shrink()?.[t.tex]??Hd,r=h=>i?(h+2*$r)/100:h*(1-s/100)/100,a=r(Math.min(e.w,e.h)),o=r(Math.max(e.w,e.h)),l=i?sn(n.pts)+xs(n.pts)*$r/100:sn(n.pts)*(1-s/100)**2,c;for(let h of t.rw?[t.rw]:yo)for(let[d,u]of[[a,o],[o,a]]){let f=Math.ceil(d/h-1e-6),g=f*u,x=h*g;(!c||f<c.n||f===c.n&&x<c.buy-1e-9)&&(c={w:h,n:f,len:g,buy:x})}return{fab:i,sh:s,a:o,c:a,net:l,roll:c.w,strips:c.n,len:c.len,buy:c.buy,waste:Math.max(0,c.buy-l),seam:c.n>1}}var vh=n=>n.rooms.reduce((t,e)=>t+_h(e).items.filter(Gd).length,0),qs=n=>n.rooms.reduce((t,e)=>t+sn(e.pts),0),Ys=n=>{let t=Xe[n.t];return t.size&&n.d&&n.d!==t.d?t.n.replace(/ Ø?\d+(×\d+)?$/,"")+(n.t==="panel"?` ${n.d*10}×${n.d*10}`:` Ø${Math.round(n.d*10)}`):t.n};function Eo(n,t){let e=[["Полотно",`${bo[t.mat||"pvc"]}, ${Wi[t.tex].toLowerCase()}, ${Zr(t.color).toLowerCase()}`],["Профиль по периметру",Xs[t.prof].toLowerCase()]],i=new Map;for(let s of t.items){let r=Ys(s),a=i.get(r)||{c:0,l:0,lin:Xe[s.t].lin};a.c++,a.lin&&(a.l+=rn(s)/100),i.set(r,a)}for(let[s,r]of i)e.push([s,r.lin?In(r.l)+" м":r.c+" шт"]);return e}function To(n){let t=new Map,e=["Полотно","Профиль","Споты","Люстры и панели","Треки","Световые линии","Карнизы","Прочее","Закладные","Электрика"],i=[],s=[],r=(o,l,c,h,d,u,f)=>{let g=o+"|"+l,x=t.get(g);return x||(x={g:o,n:l,unit:c,q:0,rooms:[],note:f||""},t.set(g,x)),typeof h=="number"?x.q+=h:x.qs=(x.qs?x.qs+"; ":"")+h,x.rooms.push([d,u]),x};for(let o of n.rooms){let l=o.variants.find(b=>b.id===o.choice),c=l||_h(o);l||i.push(o.name),s.push([o.name,c.name]);let h=Jr(o,c),d=`${In(h.len)} м × рулон ${Xn(h.roll)} м`,u=`${o.name}: потолок ${In(sn(o.pts))} м², раскрой ${In(h.a)} × ${In(h.c)} м${h.seam?`, швов: ${h.strips-1}`:", без шва"}`,f=r("Полотно",`${h.fab?"Ткань":"Полотно"} ${Wi[c.tex].toLowerCase()}, ${Zr(c.color).toLowerCase()}, рулон ${Xn(h.roll)} м`,"м",h.len,o.name,d,u);f.rooms.length>1&&!f.note.includes(u)&&(f.note+="; "+u),r("Полотно","Углы контура","шт",o.pts.length,o.name,o.pts.length+" шт");let g=xs(o.pts),x=g*1.1,p=r("Профиль",Xs[c.prof]+" профиль","м",x,o.name,`${In(x)} м · отрезки: ${o.pts.map((b,y)=>In(ke(o.pts,y)/100)).join(" + ")} м`);p.bars=1;let m=0;c.prof==="float"&&(r("Профиль","LED-лента 24 В для парящего профиля","м",g*1.05,o.name,In(g*1.05)+" м"),m+=g*gh);let v=new Map;for(let b of c.items){let y=Ys(b);(v.get(y)||v.set(y,[]).get(y)).push(b)}for(let[b,y]of v){let A=Xe[y[0].t];if(A.lin){let _=y.reduce((T,L)=>T+rn(L)/100,0);r(A.grp,b,"м",_,o.name,`${In(_)} м · отрезки: ${y.map(T=>In(rn(T)/100)).join(" + ")} м`),A.wm&&(r(A.grp,`LED-лента 24 В для «${b}»`,"м",_*1.05,o.name,In(_*1.05)+" м"),m+=_*A.wm)}else r(A.grp,b,"шт",y.length,o.name,y.length+" шт",A.w?`${Xn($i(y[0]))} Вт/шт`:"");let E={gx53:"Платформа под точечный светильник",surf:"Платформа под точечный светильник",mr16:"Платформа под точечный светильник",dbl:"Платформа под двойной спот",chand:"Закладная под люстру (крестовина)",pend:"Закладная под подвес",panel:"Закладная под панель",vent:"Термокольцо и платформа Ø100",fire:"Платформа под датчик",pipe:"Обвод трубы Ø32"}[y[0].t];E&&r("Закладные",E,"шт",y.length,o.name,y.length+" шт")}if(m>0){let b=m*1.2,y=[36,60,100,150,200,250,320,400],A=y.find(T=>T>=b),E=A?`1 × ${A} Вт`:`${Math.ceil(b/400)} × 400 Вт`,_=r("Электрика","Блок питания 24 В для LED","",E,o.name,E);_.note=(_.note?_.note+"; ":"")+`нагрузка ${Math.round(m)} Вт + 20% запаса`}}let a=[...t.values()].sort((o,l)=>e.indexOf(o.g)-e.indexOf(l.g));for(let o of a)o.bars&&(o.note=`${Math.ceil(o.q/2.5-1e-6)} хлыст. по 2,5 м (периметр + 10%)`),o.num=o.qs||(o.unit==="м"?In(o.q):String(o.q)),o.qty=o.num+(o.unit?" "+o.unit:"");return{rows:a,warn:i,used:s}}function jr(n,t,e,i,s,r){let a=Qe(n),o=[];for(let l=0;l<e;l++)for(let c=0;c<i;c++){let h=i>1?a.x0+s+(a.w-2*s)*c/(i-1):a.x0+a.w/2,d=e>1?a.y0+s+(a.h-2*s)*l/(e-1):a.y0+a.h/2;r(n,h,d)&&o.push({id:qr(),t,x:le(h),y:le(d),r:0})}return o}var yh={bg:"none",fill:"var(--fl)",wall:"var(--tx)",dot:"var(--bl)",txt:"var(--tx)",lab:"var(--pn)",ang:"var(--mu)",it:"var(--tx)",acc:"var(--bl)",ltx:"var(--on)",line:"var(--bl)",win:"var(--win)",winl:"var(--tx)"},ug={bg:"#fff",fill:"#fff",wall:"#241d17",dot:"none",txt:"#241d17",lab:"#fff",ang:"#8b8074",it:"#3a3028",acc:"#a9521c",ltx:"#fff",line:"#d08a4e",win:"#f3dcc6",winl:"#a9521c"},wt=n=>n.toFixed(1);function ui(n,t,e,i={}){let s=e.length*(i.fs||11)*.6+12,r=(i.fs||11)+8;return`<g ${i.at||""} ${i.at?'style="cursor:pointer"':""}>${i.at?`<rect x="${wt(n-s/2-8)}" y="${wt(t-r/2-9)}" width="${wt(s+16)}" height="${r+18}" fill="transparent"/>`:""}<rect x="${wt(n-s/2)}" y="${wt(t-r/2)}" width="${wt(s)}" height="${r}" rx="${r/2}" fill="${i.bg||"none"}"/><text x="${wt(n)}" y="${wt(t+(i.fs||11)*.36)}" text-anchor="middle" font-size="${i.fs||11}" font-weight="600" fill="${i.c||"var(--on)"}">${e}</text></g>`}function Wd(n,t,e,i="var(--bl)"){let s=(r,a="")=>`<circle r="${wt(r)}" fill="none" stroke="${e}" stroke-width="1.4" ${a}/>`;switch(t=Math.max(t,4),n){case"gx53":return s(t)+`<circle r="${wt(t*.42)}" fill="${i}"/>`;case"surf":return`<circle r="${wt(t)}" fill="${i}" fill-opacity=".2" stroke="${e}" stroke-width="2.4"/>`;case"mr16":return s(t)+`<circle cx="${wt(t*.12)}" r="${wt(t*.5)}" fill="${i}" fill-opacity=".35" stroke="${e}"/><path d="M${wt(t*.62)} 0H${wt(t)}" stroke="${e}"/>`;case"dbl":return`<rect x="${wt(-t)}" y="${wt(-t*.53)}" width="${wt(2*t)}" height="${wt(t*1.06)}" rx="${wt(t*.3)}" fill="none" stroke="${e}" stroke-width="1.4"/><circle cx="${wt(-t*.47)}" r="${wt(t*.3)}" fill="${i}" fill-opacity=".35" stroke="${e}"/><circle cx="${wt(t*.47)}" r="${wt(t*.3)}" fill="${i}" fill-opacity=".35" stroke="${e}"/>`;case"chand":{let r=s(t*.74);for(let a=0;a<6;a++){let o=a*Math.PI/3+Math.PI/6;r+=`<circle cx="${wt(Math.cos(o)*t*.74)}" cy="${wt(Math.sin(o)*t*.74)}" r="${wt(Math.max(2,t*.2))}" fill="${i}" stroke="${e}" stroke-width="1.2"/>`}return r+`<path d="M${wt(-t*.24)} 0H${wt(t*.24)}M0 ${wt(-t*.24)}V${wt(t*.24)}" stroke="${e}" stroke-width="1.4"/>`}case"pend":return s(t)+s(t*.62)+s(t*.25);case"panel":return`<rect x="${wt(-t)}" y="${wt(-t)}" width="${wt(2*t)}" height="${wt(2*t)}" fill="${i}" fill-opacity=".2" stroke="${e}" stroke-width="1.6"/><rect x="${wt(-t*.8)}" y="${wt(-t*.8)}" width="${wt(1.6*t)}" height="${wt(1.6*t)}" fill="none" stroke="${e}" stroke-width=".8"/>`;case"trl":return`<circle r="${wt(t)}" fill="${e}"/><circle r="${wt(t*.45)}" fill="${i}"/>`;case"vent":return s(t)+[-.4,0,.4].map(r=>`<path d="M${wt(-t*.7)} ${wt(t*r)}H${wt(t*.7)}" stroke="${e}"/>`).join("");case"fire":return s(t)+`<circle r="${wt(t*.55)}" fill="none" stroke="#ef4444" stroke-dasharray="2 2"/><circle r="${wt(t*.18)}" fill="#ef4444"/>`;case"pipe":return`<circle r="${wt(t)}" fill="#9aa0ad" stroke="${e}"/>`}return""}function $d(n){if(Xe[n].lin){let e={trin:3,tron:4,l35:4,l50:6,niche:7,corn:7}[n];return`<svg width="30" height="30" viewBox="-15 -15 30 30"><rect x="-12" y="${-e/2}" width="24" height="${e}" rx="1.5" fill="${n[0]==="t"?"var(--tx)":n[0]==="l"?"var(--bl)":"none"}" stroke="var(--tx)"/>${n==="niche"?'<path d="M-12 0H12" stroke="var(--tx)" stroke-dasharray="3 2"/>':n==="corn"?'<path d="M-12 0H12" stroke="var(--tx)"/>':""}</svg>`}return`<svg width="30" height="30" viewBox="-15 -15 30 30">${Wd(n,n==="pipe"?9:11,"var(--tx)")}</svg>`}function Kr(n,t,e,i=[46,46,46,46]){let s=Qe(n),r=Math.min((t-i[1]-i[3])/s.w,(e-i[0]-i[2])/s.h);return{k:r,ox:i[3]+(t-i[1]-i[3]-s.w*r)/2-s.x0*r,oy:i[0]+(e-i[0]-i[2]-s.h*r)/2-s.y0*r}}var wi=(n,t)=>{let e=n[t.wall],i=n[(t.wall+1)%n.length],s=Ee(e,i),r=[(i[0]-e[0])/s,(i[1]-e[1])/s];return{a:[e[0]+r[0]*t.off,e[1]+r[1]*t.off],b:[e[0]+r[0]*(t.off+t.w),e[1]+r[1]*(t.off+t.w)],u:r,n:[r[1],-r[0]],l:s}};function bh(n,t){let e=[],i=(s,r,a,o)=>{let l=ph(n,s,r,a,o);isFinite(l)&&l>.5&&e.push({p:[s,r],q:[s+a*l,r+o*l],val:l,sx:-a,sy:-o})};if(Xe[t.t].lin){let s=Math.abs(t.y1-t.y2)<.6,r=Math.abs(t.x1-t.x2)<.6;if(!s&&!r)return e;let a=(t.x1+t.x2)/2,o=(t.y1+t.y2)/2;s?(i(Math.min(t.x1,t.x2),o,-1,0),i(Math.max(t.x1,t.x2),o,1,0),i(a,o,0,-1),i(a,o,0,1)):(i(a,Math.min(t.y1,t.y2),0,-1),i(a,Math.max(t.y1,t.y2),0,1),i(a,o,-1,0),i(a,o,1,0))}else i(t.x,t.y,0,-1),i(t.x,t.y,1,0),i(t.x,t.y,0,1),i(t.x,t.y,-1,0);return e}function dg(n,t,e,i,s){let r=s?i.acc:i.it,a=Xe[n.t];if(!a.lin){let[f,g]=t(n.x,n.y);return`<g transform="translate(${wt(f)} ${wt(g)}) rotate(${n.r||0})">${Wd(n.t,(n.d||a.d)*e/2,r,i.acc)}</g>`}let o=t(n.x1,n.y1),l=t(n.x2,n.y2),c=Ee(o,l),h=Math.atan2(l[1]-o[1],l[0]-o[0])*180/Math.PI,d=Math.max(a.d*e,4),u=n.t[0]==="t"?r:n.t[0]==="l"?i.line+'" fill-opacity=".4':i.acc+'" fill-opacity=".2';return`<g transform="translate(${wt(o[0])} ${wt(o[1])}) rotate(${h.toFixed(2)})"><rect x="0" y="${wt(-d/2)}" width="${wt(c)}" height="${wt(d)}" rx="1.5" fill="${u}" stroke="${r}" stroke-width="1.2"/>${n.t[0]!=="t"?`<path d="M2 0H${wt(c-2)}" stroke="${r}" stroke-width="1" ${n.t==="corn"?"":'stroke-dasharray="4 3"'}/>`:""}</g>`}function fg(n,t,e,i,s,r){let a=wi(n,t),o=Math.max(9/i,14),l=e(a.a[0]+a.n[0]*o*.75,a.a[1]+a.n[1]*o*.75),c=e(a.b[0],a.b[1]),h=Math.atan2(a.u[1],a.u[0])*180/Math.PI,d=t.w*i,u=o*i;return`<g transform="translate(${wt(l[0])} ${wt(l[1])}) rotate(${h.toFixed(2)})"><rect width="${wt(d)}" height="${wt(u)}" fill="${s.win}" stroke="${r?s.acc:s.winl}" stroke-width="${r?2:1.2}"/><path d="M0 ${wt(u/2)}H${wt(d)}" stroke="${r?s.acc:s.winl}"/></g>`}function Mh(n,t,e,i,s,r={}){let a=n.pts,o=a.length,l="",c=a.map(d=>e(...d)),h="M"+c.map(d=>wt(d[0])+" "+wt(d[1])).join("L")+"Z";if(l+=`<path d="${h}" fill="${r.fill||s.fill}" stroke="${s.wall}" stroke-width="${r.sw||2}" stroke-linejoin="round"/>`,r.selWall!=null){let d=c[r.selWall],u=c[(r.selWall+1)%o];l+=`<path d="M${wt(d[0])} ${wt(d[1])}L${wt(u[0])} ${wt(u[1])}" stroke="${s.acc}" stroke-width="3.5"/>`}for(let d of n.windows)l+=fg(a,d,e,i,s,r.selWin===d.id);if(l+=`<g opacity="${r.fade?.4:1}">`+t.items.map(d=>dg(d,e,i,s,r.selItem===d.id)).join(""),!r.mini){for(let d of t.items)if(Xe[d.t].lin&&d.id!==r.selItem&&rn(d)*i>34){let u=e(d.x1,d.y1),f=e(d.x2,d.y2),g=Ee(u,f),x=-(f[1]-u[1])/g,p=(f[0]-u[0])/g,m=p<-.01||Math.abs(p)<.01&&x<0?-1:1;l+=ui((u[0]+f[0])/2+x*15*m,(u[1]+f[1])/2+p*14*m,Xn(rn(d)),{c:s.txt,bg:s.lab,fs:r.fs,at:r.edit?`data-lab="len:${d.id}"`:""})}}if(l+="</g>",r.mini)return l;for(let d=0;d<o;d++){let u=Si(a,d);if(Math.abs(u-90)>.6&&Math.abs(u-270)>.6){let f=c[d],g=c[(d-1+o)%o],x=c[(d+1)%o],p=(g[0]-f[0])/Ee(g,f)+(x[0]-f[0])/Ee(x,f),m=(g[1]-f[1])/Ee(g,f)+(x[1]-f[1])/Ee(x,f),v=Math.hypot(p,m);if(v<.05)continue;u>180&&(p=-p,m=-m),l+=`<text x="${wt(f[0]+p/v*20)}" y="${wt(f[1]+m/v*20+4)}" font-size="10" text-anchor="middle" fill="${s.ang}">${Math.round(u)}°</text>`}}for(let d of n.windows){let u=wi(a,d),f=e((u.a[0]+u.b[0])/2-u.n[0]*1,(u.a[1]+u.b[1])/2-u.n[1]*1),g=`${Xn(d.w)}${d.type==="floor"?" в пол":" окно"}`,x=Math.abs(u.n[0])*(g.length*3.4+12)+Math.abs(u.n[1])*17;l+=ui(f[0]-u.n[0]*x,f[1]-u.n[1]*x,g,{bg:s.acc,c:s.ltx,fs:10})}for(let d=0;d<o;d++){let u=c[d],f=c[(d+1)%o],g=Ee(u,f);if(g<16)continue;let x=(f[1]-u[1])/g,p=-(f[0]-u[0])/g,m=n.windows.some(b=>b.wall===d&&Math.abs(b.off+b.w/2-ke(a,d)/2)<b.w/2+20),v=(m?14*i*.75+6:0)+Math.abs(x)*21+Math.abs(p)*15;l+=ui((u[0]+f[0])/2+x*v,(u[1]+f[1])/2+p*v,Xn(ke(a,d)),{c:s.txt,bg:s.lab,fs:r.fs,at:r.edit?`data-lab="wall:${d}"`:""})}if(s.dot!=="none")for(let d of c)l+=`<rect x="${wt(d[0]-(r.big?5.5:3.5))}" y="${wt(d[1]-(r.big?5.5:3.5))}" width="${r.big?11:7}" height="${r.big?11:7}" rx="${r.big?3:2}" fill="${s.dot}"/>`;return l}function Qr(n,t,e,i,s=ug,r){let a=Kr(n.pts,e,i,r?[12,12,12,12]:[42,48,42,48]),o=(l,c)=>[l*a.k+a.ox,c*a.k+a.oy];return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${i}" width="${e}" height="${i}" font-family="Manrope,Arial,sans-serif">${s.bg!=="none"?`<rect width="${e}" height="${i}" fill="${s.bg}"/>`:""}${Mh(n,t,o,a.k,s,{mini:r,sw:r?1.4:1.6})}</svg>`}var ns={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pf=0,ru=1,If=2;var $a=1,Lf=2,Ir=3,ss=0,Tn=1,An=2,Cs=0,Lr=1,Xa=2,au=3,ou=4,Df=5;var Ps=100,Nf=101,Uf=102,Ff=103,Of=104,Bf=200,kf=201,zf=202,Hf=203,lu=204,cu=205,Vf=206,Gf=207,Wf=208,$f=209,Xf=210,qf=211,Yf=212,Zf=213,Jf=214,al=0,ol=1,ll=2,pr=3,cl=4,hl=5,ul=6,dl=7,hu=0,jf=1,Kf=2,_i=0,uu=1,du=2,fu=3,pu=4,mu=5,gu=6,qa=7;var _u=300,Ui=301,rs=302,Ya=303,Za=304,mr=1e3,pi=1001,fl=1002,Ue=1003,Vl=1004;var xu=1005;var an=1006,Qf=1007;var Is=1008;var Dn=1009,vu=1010,yu=1011,Dr=1012,Gl=1013,ri=1014,Zn=1015,Rn=1016,Wl=1017,$l=1018,Ls=1020,bu=35902,Mu=35899,Su=1021,wu=1022,Wn=1023,gi=1026,xi=1027,Eu=1028,Xl=1029,as=1030,ql=1031;var Yl=1033,Ja=33776,ja=33777,Ka=33778,Qa=33779,Zl=35840,Jl=35841,jl=35842,Kl=35843,Ql=36196,tc=37492,ec=37496,nc=37488,ic=37489,to=37490,sc=37491,rc=37808,ac=37809,oc=37810,lc=37811,cc=37812,hc=37813,uc=37814,dc=37815,fc=37816,pc=37817,mc=37818,gc=37819,_c=37820,xc=37821,vc=36492,yc=36494,bc=36495,Mc=36283,Sc=36284,eo=36285,wc=36286;var da=2300,pl=2301,sl=2302,Zh=2303,Jh=2400,jh=2401,Kh=2402;var tp=3200;var Ec=0,ep=1,Fi="",vn="srgb",fa="srgb-linear",pa="linear",xe="srgb";var rl=7680;var np=519,ip=512,sp=513,rp=514,Tu=515,ap=516,op=517,Au=518,Ru=519,Cu=35044;var Pu="300 es",Yn=2e3,gr=2001;function mg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var gg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gg.Float16Array=Float16Array);function _g(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lp(){let n=ma("canvas");return n.style.display="block",n}var Xd={},_r=null;function ga(...n){let t="THREE."+n.shift();_r?_r("log",t,...n):console.log(t,...n)}function cp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ht(...n){n=cp(n);let t="THREE."+n.shift();if(_r)_r("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Wt(...n){n=cp(n);let t="THREE."+n.shift();if(_r)_r("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function mi(...n){let t=n.join(" ");t in Xd||(Xd[t]=!0,Ht(...n))}function hp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var up={[al]:al,[ll]:ul,[cl]:cl,[pr]:hl,[ol]:ol,[ul]:ll,[dl]:dl,[hl]:pr},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qd=1234567,la=Math.PI/180,xr=180/Math.PI;function Oi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function ne(n,t,e){return Math.max(t,Math.min(e,n))}function Iu(n,t){return(n%t+t)%t}function xg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function vg(n,t,e){return n!==t?(e-n)/(t-n):0}function ca(n,t,e){return(1-e)*n+e*t}function yg(n,t,e,i){return ca(n,t,1-Math.exp(-e*i))}function bg(n,t=1){return t-Math.abs(Iu(n,t*2)-t)}function Mg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Sg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function wg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Eg(n,t){return n+Math.random()*(t-n)}function Tg(n){return n*(.5-Math.random())}function Ag(n){n!==void 0&&(qd=n);let t=qd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rg(n){return n*la}function Cg(n){return n*xr}function Pg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ig(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function no(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Lg(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:Ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Tc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Du(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Nu={DEG2RAD:la,RAD2DEG:xr,generateUUID:Oi,clamp:ne,euclideanModulo:Iu,mapLinear:xg,inverseLerp:vg,lerp:ca,damp:yg,pingpong:bg,smoothstep:Mg,smootherstep:Sg,randInt:wg,randFloat:Eg,randFloatSpread:Tg,seededRandom:Ag,degToRad:Rg,radToDeg:Cg,isPowerOfTwo:Pg,ceilPowerOfTwo:Ig,floorPowerOfTwo:no,setQuaternionFromProperEuler:Lg,normalize:Du,denormalize:Lu},zu=class zu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zu.prototype.isVector2=!0;var dt=zu,kn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*x;p<0&&(u=-u,f=-f,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);m=Math.sin(m*v)/b,o=Math.sin(o*v)/b,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+x*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hu=class Hu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sh.copy(this).projectOnVector(t),this.sub(Sh)}reflect(t){return this.sub(Sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hu.prototype.isVector3=!0;var F=Hu,Sh=new F,Yd=new kn,Vu=class Vu{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=s[0],p=s[3],m=s[6],v=s[1],b=s[4],y=s[7],A=s[2],E=s[5],_=s[8];return r[0]=a*x+o*v+l*A,r[3]=a*p+o*b+l*E,r[6]=a*m+o*y+l*_,r[1]=c*x+h*v+d*A,r[4]=c*p+h*b+d*E,r[7]=c*m+h*y+d*_,r[2]=u*x+f*v+g*A,r[5]=u*p+f*b+g*E,r[8]=u*m+f*y+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wh.makeScale(t,e)),this}rotate(t){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wh.makeRotation(-t)),this}translate(t,e){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Vu.prototype.isMatrix3=!0;var Jt=Vu,wh=new Jt,Zd=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jd=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dg(){let n={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fa]:{primaries:t,whitePoint:i,transfer:pa,toXYZ:Zd,fromXYZ:Jd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:Zd,fromXYZ:Jd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}var he=Dg();function Ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Zs,ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Zs===void 0&&(Zs=ma("canvas")),Zs.width=t.width,Zs.height=t.height;let s=Zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Zs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ma("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ii(e[i]/255)*255):e[i]=Ii(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ng=0,vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Eh(s[a].image)):r.push(Eh(s[a]))}else r=Eh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Eh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ml.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Ug=0,Th=new F,Sn=class n extends si{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=pi,s=pi,r=an,a=Is,o=Wn,l=Dn,c=n.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Oi(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mr:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mr:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=_u;Sn.DEFAULT_ANISOTROPY=1;var Gu=class Gu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(f+1)/2,A=(m+1)/2,E=(h+u)/4,_=(d+x)/4,T=(g+p)/4;return b>y&&b>A?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=_/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=T/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=_/r,s=T/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gu.prototype.isVector4=!0;var Me=Gu,gl=class extends si{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends gl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},_a=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Hl=class Hl{constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,g,x,p)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),a=1/Js.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fg,t,Og)}lookAt(t,e,i){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),Xi.crossVectors(i,On),Xi.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Xi.crossVectors(i,On)),Xi.normalize(),Ro.crossVectors(On,Xi),s[0]=Xi.x,s[4]=Ro.x,s[8]=On.x,s[1]=Xi.y,s[5]=Ro.y,s[9]=On.y,s[2]=Xi.z,s[6]=Ro.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],v=i[3],b=i[7],y=i[11],A=i[15],E=s[0],_=s[4],T=s[8],L=s[12],C=s[1],O=s[5],D=s[9],U=s[13],z=s[2],q=s[6],J=s[10],V=s[14],B=s[3],k=s[7],G=s[11],Z=s[15];return r[0]=a*E+o*C+l*z+c*B,r[4]=a*_+o*O+l*q+c*k,r[8]=a*T+o*D+l*J+c*G,r[12]=a*L+o*U+l*V+c*Z,r[1]=h*E+d*C+u*z+f*B,r[5]=h*_+d*O+u*q+f*k,r[9]=h*T+d*D+u*J+f*G,r[13]=h*L+d*U+u*V+f*Z,r[2]=g*E+x*C+p*z+m*B,r[6]=g*_+x*O+p*q+m*k,r[10]=g*T+x*D+p*J+m*G,r[14]=g*L+x*U+p*V+m*Z,r[3]=v*E+b*C+y*z+A*B,r[7]=v*_+b*O+y*q+A*k,r[11]=v*T+b*D+y*J+A*G,r[15]=v*L+b*U+y*V+A*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15],v=l*f-c*u,b=o*f-c*d,y=o*u-l*d,A=a*f-c*h,E=a*u-l*h,_=a*d-o*h;return e*(x*v-p*b+m*y)-i*(g*v-p*A+m*E)+s*(g*b-x*A+m*_)-r*(g*y-x*E+p*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=e*o-i*a,b=e*l-s*a,y=e*c-r*a,A=i*l-s*o,E=i*c-r*o,_=s*c-r*l,T=h*x-d*g,L=h*p-u*g,C=h*m-f*g,O=d*p-u*x,D=d*m-f*x,U=u*m-f*p,z=v*U-b*D+y*O+A*C-E*L+_*T;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/z;return t[0]=(o*U-l*D+c*O)*q,t[1]=(s*D-i*U-r*O)*q,t[2]=(x*_-p*E+m*A)*q,t[3]=(u*E-d*_-f*A)*q,t[4]=(l*C-a*U-c*L)*q,t[5]=(e*U-s*C+r*L)*q,t[6]=(p*y-g*_-m*b)*q,t[7]=(h*_-u*y+f*b)*q,t[8]=(a*D-o*C+c*T)*q,t[9]=(i*C-e*D-r*T)*q,t[10]=(g*E-x*y+m*v)*q,t[11]=(d*y-h*E-f*v)*q,t[12]=(o*L-a*O-l*T)*q,t[13]=(e*O-i*L+s*T)*q,t[14]=(x*b-g*A-p*v)*q,t[15]=(h*A-d*b+u*v)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,x=a*h,p=a*d,m=o*d,v=l*c,b=l*h,y=l*d,A=i.x,E=i.y,_=i.z;return s[0]=(1-(x+m))*A,s[1]=(f+y)*A,s[2]=(g-b)*A,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(u+m))*E,s[6]=(p+v)*E,s[7]=0,s[8]=(g+b)*_,s[9]=(p-v)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Js.set(s[0],s[1],s[2]).length(),o=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let c=1/a,h=1/o,d=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,e.setFromRotationMatrix(Qn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Yn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Yn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===gr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Yn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Yn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===gr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Hl.prototype.isMatrix4=!0;var be=Hl,Js=new F,Qn=new be,Fg=new F(0,0,0),Og=new F(1,1,1),Xi=new F,Ro=new F,On=new F,jd=new be,Kd=new kn,Li=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kd.setFromEuler(this),this.setFromQuaternion(Kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bg=0,Qd=new F,js=new kn,Ei=new be,Co=new F,ta=new F,kg=new F,zg=new kn,tf=new F(1,0,0),ef=new F(0,1,0),nf=new F(0,0,1),sf={type:"added"},Hg={type:"removed"},Ks={type:"childadded",child:null},Ah={type:"childremoved",child:null},Rh=!0,Ch=!0,En=class n extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new Li,i=new kn,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new Jt}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=Rh,this.matrixWorldAutoUpdate=Ch,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(tf,t)}rotateY(t){return this.rotateOnAxis(ef,t)}rotateZ(t){return this.rotateOnAxis(nf,t)}translateOnAxis(t,e){return Qd.copy(t).applyQuaternion(this.quaternion),this.position.add(Qd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tf,t)}translateY(t){return this.translateOnAxis(ef,t)}translateZ(t){return this.translateOnAxis(nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Co.copy(t):Co.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(ta,Co,this.up):Ei.lookAt(Co,ta,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Ei),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hg),Ah.child=t,this.dispatchEvent(Ah),Ah.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,t,kg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,zg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ch}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ch=t}};En.DEFAULT_UP=new F(0,1,0);var ii=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vg={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ii;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},vs={h:0,s:0,l:0};function Ph(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=Iu(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ph(a,r,t+1/3),this.g=Ph(a,r,t),this.b=Ph(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let i=dp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return he.workingToColorSpace(pn.copy(this),t),Math.round(ne(pn.r*255,0,255))*65536+Math.round(ne(pn.g*255,0,255))*256+Math.round(ne(pn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(pn.copy(this),e);let i=pn.r,s=pn.g,r=pn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=vn){he.workingToColorSpace(pn.copy(this),t);let e=pn.r,i=pn.g,s=pn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(vs),ti.s===0&&(ti.h=vs.h),vs.s===0&&(vs.h=ti.h);let i=ca(ti.h,vs.h,e),s=ca(ti.s,vs.s,e),r=ca(ti.l,vs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Vt;Vt.NAMES=dp;var va=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new F,Ti=new F,Ih=new F,Ai=new F,Qs=new F,tr=new F,rf=new F,Lh=new F,Dh=new F,Nh=new F,Uh=new Me,Fh=new Me,Oh=new Me,br=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ei.subVectors(s,e),Ti.subVectors(i,e),Ih.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(Ti),l=ei.dot(Ih),c=Ti.dot(Ti),h=Ti.dot(Ih),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Uh.setScalar(0),Fh.setScalar(0),Oh.setScalar(0),Uh.fromBufferAttribute(t,e),Fh.fromBufferAttribute(t,i),Oh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Uh,r.x),a.addScaledVector(Fh,r.y),a.addScaledVector(Oh,r.z),a}static isFrontFacing(t,e,i,s){return ei.subVectors(i,e),Ti.subVectors(t,e),ei.cross(Ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ei.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Qs.subVectors(s,i),tr.subVectors(r,i),Lh.subVectors(t,i);let l=Qs.dot(Lh),c=tr.dot(Lh);if(l<=0&&c<=0)return e.copy(i);Dh.subVectors(t,s);let h=Qs.dot(Dh),d=tr.dot(Dh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Qs,a);Nh.subVectors(t,r);let f=Qs.dot(Nh),g=tr.dot(Nh);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(tr,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return rf.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(rf,o);let m=1/(p+x+u);return a=x*m,o=u*m,e.copy(i).addScaledVector(Qs,a).addScaledVector(tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ji=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Po.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Po.copy(i.boundingBox)),Po.applyMatrix4(t.matrixWorld),this.union(Po)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ea),Io.subVectors(this.max,ea),er.subVectors(t.a,ea),nr.subVectors(t.b,ea),ir.subVectors(t.c,ea),!Bh(Gg,er,nr,ir,Io)))return!1;qi.subVectors(nr,er),Yi.subVectors(ir,nr),ys.subVectors(er,ir);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-ys.z,ys.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,ys.z,0,-ys.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-ys.y,ys.x,0];return Bh(e,er,nr,ir,Io)?(Lo.crossVectors(qi,Yi),e=[Lo.x,Lo.y,Lo.z],Bh(e,er,nr,ir,Io)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new F,new F,new F,new F,new F,new F,new F,new F],ni=new F,Po=new Ji,er=new F,nr=new F,ir=new F,qi=new F,Yi=new F,ys=new F,ea=new F,Io=new F,Lo=new F,bs=new F,Gg=[1,0,0,0,1,0,0,0,1];function Bh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){bs.fromArray(n,r);let o=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=t.dot(bs),c=e.dot(bs),h=i.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var We=new F,Do=new dt,Wg=0,Mn=class extends si{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Cu,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=t!==void 0?Tc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Du(t,this.array)}};var ya=class extends Mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ba=class extends Mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ae=class extends Mn{constructor(t,e,i){super(new Float32Array(t),e,i)}},$g=new Ji,na=new F,kh=new F,Mr=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$g.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;na.subVectors(t,this.center);let e=na.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(na,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(na.copy(t.center).add(kh)),this.expandByPoint(na.copy(t.center).sub(kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xg=0,qn=new be,zh=new En,sr=new F,Bn=new Ji,ia=new Ji,di=new F,No=new F,Uo=new F,mn=class n extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mg(t)?ba:ya)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,i){return qn.makeTranslation(t,e,i),this.applyMatrix4(qn),this}scale(t,e,i){return qn.makeScale(t,e,i),this.applyMatrix4(qn),this}lookAt(t){return zh.lookAt(t),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(No.addVectors(this.boundingBox.min,Bn.min),Uo.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(No),this.boundingBox.expandByPoint(Uo)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ia.setFromBufferAttribute(o),this.morphTargetsRelative?(No.addVectors(Bn.min,ia.min),Uo.addVectors(Bn.max,ia.max),Bn.expandByPoint(No),Bn.expandByPoint(Uo)):(Bn.expandByPoint(ia.min),Bn.expandByPoint(ia.max))}Bn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)di.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(di));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)di.fromBufferAttribute(o,c),l&&(sr.fromBufferAttribute(t,c),di.add(sr)),s=Math.max(s,i.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new F,l[L]=new F;let h=new F,d=new F,u=new F,f=new dt,g=new dt,x=new dt,p=new F,m=new F;function v(L,C,O){c[L]=c[C]=c[O]=1,h.fromBufferAttribute(i,L),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,O),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,C),x.fromBufferAttribute(r,O),d.sub(h),u.sub(h),g.sub(f),x.sub(f);let D=1/(g.x*x.y-x.x*g.y);isFinite(D)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(D),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(D),o[L].add(p),o[C].add(p),o[O].add(p),l[L].add(m),l[C].add(m),l[O].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,C=b.length;L<C;++L){let O=b[L],D=O.start,U=O.count;for(let z=D,q=Math.min(t.count,D+U);z<q;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new F,A=new F,E=new F,_=new F;function T(L){E.fromBufferAttribute(s,L),_.copy(E);let C=o[L];y.copy(C),y.sub(E.multiplyScalar(E.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),A.crossVectors(_,C);let D=A.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,D)}for(let L=0,C=i.count;L<C;++L)c[L]&&T(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)di.fromBufferAttribute(t,e),di.normalize(),t.setXYZ(e,di.x,di.y,di.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new Mn(u,h,d)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Cu,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=af(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=af(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function af(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Oi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var xn=new F,Ma=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Tc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Du(t,this.data.array)}},Hh=new F,qg=new F,Yg=new Jt,yn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Hh.subVectors(i,e).cross(qg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Yg.getNormalMatrix(t),s=this.coplanarPoint(Hh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zg=0,Di=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Lr,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=cu,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new yn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Sr=class extends Di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rr,sa=new F,ar=new F,or=new F,lr=new dt,ra=new dt,fp=new be,Fo=new F,aa=new F,Oo=new F,of=new dt,Vh=new dt,lf=new dt,Sa=class extends En{constructor(t=new Sr){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new mn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xl(e,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new Ma(i,3,0,!1)),rr.setAttribute("uv",new Ma(i,2,3,!1))}this.geometry=rr,this.material=t,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Wt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ar.setFromMatrixScale(this.matrixWorld),fp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ar.multiplyScalar(-or.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Bo(Fo.set(-.5,-.5,0),or,a,ar,s,r),Bo(aa.set(.5,-.5,0),or,a,ar,s,r),Bo(Oo.set(.5,.5,0),or,a,ar,s,r),of.set(0,0),Vh.set(1,0),lf.set(1,1);let o=t.ray.intersectTriangle(Fo,aa,Oo,!1,sa);if(o===null&&(Bo(aa.set(-.5,.5,0),or,a,ar,s,r),Vh.set(0,1),o=t.ray.intersectTriangle(Fo,Oo,aa,!1,sa),o===null))return;let l=t.ray.origin.distanceTo(sa);l<t.near||l>t.far||e.push({distance:l,point:sa.clone(),uv:br.getInterpolation(sa,Fo,aa,Oo,of,Vh,lf,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Bo(n,t,e,i,s,r){lr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ra.x=r*lr.x-s*lr.y,ra.y=s*lr.x+r*lr.y):ra.copy(lr),n.copy(t),n.x+=ra.x,n.y+=ra.y,n.applyMatrix4(fp)}var Ci=new F,Gh=new F,ko=new F,zo=new F,wr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Gh.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),zo.copy(this.origin).sub(Gh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ko),o=zo.dot(this.direction),l=-zo.dot(ko),c=zo.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Gh).addScaledVector(ko,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let i=Ci.dot(this.direction),s=Ci.dot(Ci)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=i.x-a.x,v=i.y-a.y,b=i.z-a.z,y=Math.abs(l),A=Math.abs(c),E=Math.abs(h),_,T,L,C,O,D,U,z,q,J,V,B;if(y>=A&&y>=E?(L=l,D=d,q=g,B=m,l>=0?(_=c,T=h,C=u,O=f,U=x,z=p,J=v,V=b):(_=h,T=c,C=f,O=u,U=p,z=x,J=b,V=v)):A>=E?(L=c,D=u,q=x,B=v,c>=0?(_=h,T=l,C=f,O=d,U=p,z=g,J=b,V=m):(_=l,T=h,C=d,O=f,U=g,z=p,J=m,V=b)):(L=h,D=f,q=p,B=b,h>=0?(_=l,T=c,C=d,O=u,U=g,z=x,J=m,V=v):(_=c,T=l,C=u,O=d,U=x,z=g,J=v,V=m)),L===0)return null;let k=_/L,G=T/L,Z=1/L,tt=C-k*D,ct=O-G*D,$=U-k*q,nt=z-G*q,lt=J-k*B,St=V-G*B,ht=lt*nt-St*$,Tt=tt*St-ct*lt,ye=$*ct-nt*tt;if(s){if(ht<0||Tt<0||ye<0)return null}else if((ht<0||Tt<0||ye<0)&&(ht>0||Tt>0||ye>0))return null;let Pt=ht+Tt+ye;if(Pt===0)return null;let ae=Z*(ht*D+Tt*q+ye*B);return(Pt>0?ae<0:ae>0)?null:this.at(ae/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zn=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cf=new be,Ms=new wr,Ho=new Mr,hf=new F,Vo=new F,Go=new F,Wo=new F,uf=new F,df=new F,ff=new F,$o=new dt,Xo=new dt,qo=new dt,Wh=new Me,Yo=new Me,pf=new F,Zo=new F,Be=class extends En{constructor(t=new mn,e=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Yo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Wh.fromBufferAttribute(a[c],e),o?Yo.addScaledVector(Wh,d):Yo.addScaledVector(Wh.sub(i),d))}i.add(Yo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(Ho.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Ho,hf)===null||Ms.origin.distanceToSquared(hf)>(t.far-t.near)**2))&&(cf.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(cf),!(i.boundingBox!==null&&Ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,A=b;y<A;y+=3){let E=o.getX(y),_=o.getX(y+1),T=o.getX(y+2);s=Jo(this,m,t,i,c,h,d,E,_,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=o.getX(p),b=o.getX(p+1),y=o.getX(p+2);s=Jo(this,a,t,i,c,h,d,v,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,A=b;y<A;y+=3){let E=y,_=y+1,T=y+2;s=Jo(this,m,t,i,c,h,d,E,_,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=p,b=p+1,y=p+2;s=Jo(this,a,t,i,c,h,d,v,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Jg(n,t,e,i,s,r,a,o){let l;if(t.side===Tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ss,o),l===null)return null;Zo.copy(o),Zo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Zo);return c<e.near||c>e.far?null:{distance:c,point:Zo.clone(),object:n}}function Jo(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Vo),n.getVertexAttribute("position",l,Go),n.getVertexAttribute("position",c,Wo);let h=Jg(n,t,e,i,Vo,Go,Wo,pf);if(h){let d=new F;br.getBarycoord(pf,Vo,Go,Wo,d),s&&(n.getVertexAttribute("uv",o,$o),n.getVertexAttribute("uv",l,Xo),n.getVertexAttribute("uv",c,qo),h.uv=new dt().addScaledVector($o,d.x).addScaledVector(Xo,d.y).addScaledVector(qo,d.z)),r&&(n.getVertexAttribute("uv1",o,$o),n.getVertexAttribute("uv1",l,Xo),n.getVertexAttribute("uv1",c,qo),h.uv1=new dt().addScaledVector($o,d.x).addScaledVector(Xo,d.y).addScaledVector(qo,d.z)),a&&(n.getVertexAttribute("normal",o,uf),n.getVertexAttribute("normal",l,df),n.getVertexAttribute("normal",c,ff),h.normal=new F().addScaledVector(uf,d.x).addScaledVector(df,d.y).addScaledVector(ff,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};br.getNormal(Vo,Go,Wo,u.normal),h.face=u,h.barycoord=d}return h}var ws=class extends Sn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ue,h=Ue,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=new Mr,jg=new dt(.5,.5),jo=new F,ji=class{constructor(t=new yn,e=new yn,i=new yn,s=new yn,r=new yn,a=new yn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],b=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,m-g,A-v).normalize(),s[1].setComponents(c+a,f+h,m+g,A+v).normalize(),s[2].setComponents(c+o,f+d,m+x,A+b).normalize(),s[3].setComponents(c-o,f-d,m-x,A-b).normalize(),i)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,f-u,m-p,A-y).normalize();else if(s[4].setComponents(c-l,f-u,m-p,A-y).normalize(),e===Yn)s[5].setComponents(c+l,f+u,m+p,A+y).normalize();else if(e===gr)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=jg.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(jo.x=s.normal.x>0?t.max.x:t.min.x,jo.y=s.normal.y>0?t.max.y:t.min.y,jo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mf=new be,vl=class n{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ji),i[s].setFromProjectionMatrix(mf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ji),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var wa=class extends Sn{constructor(t=[],e=Ui,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Er=class extends Sn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends Sn{constructor(t,e,i=ri,s,r,a,o=Ue,l=Ue,c,h=gi,d=1){if(h!==gi&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ea=class extends Ni{constructor(t,e=ri,i=Ui,s,r,a=Ue,o=Ue,l,c=gi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ta=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Hn=class n extends mn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(d,2));function g(x,p,m,v,b,y,A,E,_,T,L){let C=y/_,O=A/T,D=y/2,U=A/2,z=E/2,q=_+1,J=T+1,V=0,B=0,k=new F;for(let G=0;G<J;G++){let Z=G*O-U;for(let tt=0;tt<q;tt++){let ct=tt*C-D;k[x]=ct*v,k[p]=Z*b,k[m]=z,c.push(k.x,k.y,k.z),k[x]=0,k[p]=0,k[m]=E>0?1:-1,h.push(k.x,k.y,k.z),d.push(tt/_),d.push(1-G/T),V+=1}}for(let G=0;G<T;G++)for(let Z=0;Z<_;Z++){let tt=u+Z+q*G,ct=u+Z+q*(G+1),$=u+(Z+1)+q*(G+1),nt=u+(Z+1)+q*G;l.push(tt,ct,nt),l.push(ct,$,nt),B+=6}o.addGroup(f,B,L),f+=B,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Aa=class n extends mn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],p=i/2,m=0;v(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ae(d,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(f,2));function v(){let y=new F,A=new F,E=0,_=(e-t)/i;for(let T=0;T<=r;T++){let L=[],C=T/r,O=C*(e-t)+t;for(let D=0;D<=s;D++){let U=D/s,z=U*l+o,q=Math.sin(z),J=Math.cos(z);A.x=O*q,A.y=-C*i+p,A.z=O*J,d.push(A.x,A.y,A.z),y.set(q,_,J).normalize(),u.push(y.x,y.y,y.z),f.push(U,1-C),L.push(g++)}x.push(L)}for(let T=0;T<s;T++)for(let L=0;L<r;L++){let C=x[L][T],O=x[L+1][T],D=x[L+1][T+1],U=x[L][T+1];(t>0||L!==0)&&(h.push(C,O,U),E+=3),(e>0||L!==r-1)&&(h.push(O,D,U),E+=3)}c.addGroup(m,E,0),m+=E}function b(y){let A=g,E=new dt,_=new F,T=0,L=y===!0?t:e,C=y===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),g++;let O=g;for(let D=0;D<=s;D++){let z=D/s*l+o,q=Math.cos(z),J=Math.sin(z);_.x=L*J,_.y=p*C,_.z=L*q,d.push(_.x,_.y,_.z),u.push(0,C,0),E.x=q*.5+.5,E.y=J*.5*C+.5,f.push(E.x,E.y),g++}for(let D=0;D<s;D++){let U=A+D,z=O+D;y===!0?h.push(z,z+1,U):h.push(z+1,z,U),T+=3}c.addGroup(m,T,y===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,s=[],r=[],a=[],o=new F,l=new be;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Tr=class extends Vn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},yl=class extends Tr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Uu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var gf=new F,_f=new F,$h=new Uu,Xh=new Uu,qh=new Uu,bl=class extends Vn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(_f.subVectors(s[0],s[1]).add(s[0]),c=_f);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(gf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),$h.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,x,p),Xh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,x,p),qh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&($h.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Xh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),qh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set($h.calc(l),Xh.calc(l),qh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Kg(n,t){let e=1-n;return e*e*t}function Qg(n,t){return 2*(1-n)*n*t}function t0(n,t){return n*n*t}function ha(n,t,e,i){return Kg(n,t)+Qg(n,e)+t0(n,i)}function e0(n,t){let e=1-n;return e*e*e*t}function n0(n,t){let e=1-n;return 3*e*e*n*t}function i0(n,t){return 3*(1-n)*n*n*t}function s0(n,t){return n*n*n*t}function ua(n,t,e,i,s){return e0(n,t)+n0(n,e)+i0(n,i)+s0(n,s)}var Ra=class extends Vn{constructor(t=new dt,e=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ua(t,s.x,r.x,a.x,o.x),ua(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ml=class extends Vn{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ua(t,s.x,r.x,a.x,o.x),ua(t,s.y,r.y,a.y,o.y),ua(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ca=class extends Vn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sl=class extends Vn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends Vn{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ha(t,s.x,r.x,a.x),ha(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends Vn{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ha(t,s.x,r.x,a.x),ha(t,s.y,r.y,a.y),ha(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(xf(o,l.x,c.x,h.x,d.x),xf(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},vf=Object.freeze({__proto__:null,ArcCurve:yl,CatmullRomCurve3:bl,CubicBezierCurve:Ra,CubicBezierCurve3:Ml,EllipseCurve:Tr,LineCurve:Ca,LineCurve3:Sl,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:wl,SplineCurve:Ia}),El=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new vf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Es=class extends El{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ca(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Pa(this.currentPoint.clone(),new dt(t,e),new dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Ra(this.currentPoint.clone(),new dt(t,e),new dt(i,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ia(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Tr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ts=class extends Es{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Es().fromJSON(s))}return this}};function r0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=pp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=h0(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=n[u],g=n[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return La(r,a,e,o,l,c,0),a}function pp(n,t,e,i,s){let r;if(s===b0(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=yf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=yf(a/i|0,n[a],n[a+1],r);return r&&Ar(r,r.next)&&(Na(r),r=r.next),r}function As(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ar(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Na(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function La(n,t,e,i,s,r,a){if(!n)return;!a&&r&&m0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?o0(n,i,s,r):a0(n)){t.push(l.i,n.i,c.i),Na(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=l0(As(n),t),La(n,t,e,i,s,r,2)):a===2&&c0(n,t,e,i,s,r):La(As(n),t,e,i,s,r,1);break}}}function a0(n){let t=n.prev,e=n,i=n.next;if(Ne(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&oa(s,o,r,l,a,c,g.x,g.y)&&Ne(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function o0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ne(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),x=Math.max(o,l,c),p=Math.max(h,d,u),m=Qh(f,g,t,e,i),v=Qh(x,p,t,e,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=m&&y&&y.z<=v;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&oa(o,h,l,d,c,u,b.x,b.y)&&Ne(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&oa(o,h,l,d,c,u,y.x,y.y)&&Ne(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&oa(o,h,l,d,c,u,b.x,b.y)&&Ne(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&oa(o,h,l,d,c,u,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function l0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ar(i,s)&&gp(i,e,e.next,s)&&Da(i,s)&&Da(s,i)&&(t.push(i.i,e.i,s.i),Na(e),Na(e.next),e=n=s),e=e.next}while(e!==n);return As(e)}function c0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&x0(a,o)){let l=_p(a,o);a=As(a,a.next),l=As(l,l.next),La(a,t,e,i,s,r,0),La(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function h0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=pp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(_0(c))}s.sort(u0);for(let r=0;r<s.length;r++)e=d0(s[r],e);return e}function u0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function d0(n,t){let e=f0(n,t);if(!e)return t;let i=_p(e,n);return As(i,i.next),As(e,e.next)}function f0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ar(n,e))return e;do{if(Ar(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&mp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);Da(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&p0(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function p0(n,t){return Ne(n.prev,n,t.prev)<0&&Ne(t.next,n,n.next)<0}function m0(n,t,e,i){let s=n;do s.z===0&&(s.z=Qh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,g0(s)}function g0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Qh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function _0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function mp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function oa(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&mp(n,t,e,i,s,r,a,o)}function x0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!v0(n,t)&&(Da(n,t)&&Da(t,n)&&y0(n,t)&&(Ne(n.prev,n,t.prev)||Ne(n,t.prev,t))||Ar(n,t)&&Ne(n.prev,n,n.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ar(n,t){return n.x===t.x&&n.y===t.y}function gp(n,t,e,i){let s=Qo(Ne(n,t,e)),r=Qo(Ne(n,t,i)),a=Qo(Ne(e,i,n)),o=Qo(Ne(e,i,t));return!!(s!==r&&a!==o||s===0&&Ko(n,e,t)||r===0&&Ko(n,i,t)||a===0&&Ko(e,n,i)||o===0&&Ko(e,t,i))}function Ko(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Qo(n){return n>0?1:n<0?-1:0}function v0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&gp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Da(n,t){return Ne(n.prev,n,n.next)<0?Ne(n,t,n.next)>=0&&Ne(n,n.prev,t)>=0:Ne(n,t,n.prev)<0||Ne(n,n.next,t)<0}function y0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function _p(n,t){let e=tu(n.i,n.x,n.y),i=tu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function yf(n,t,e,i){let s=tu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Na(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function tu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function b0(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var eu=class{static triangulate(t,e,i=2){return r0(t,e,i)}},fr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];bf(t),Mf(i,t);let a=t.length;e.forEach(bf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Mf(i,e[l]);let o=eu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function bf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Mf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ki=class n extends mn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*u-a;for(let b=0;b<c;b++){let y=b*d-r;g.push(y,-v,0),x.push(0,0,1),p.push(b/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let b=v+c*m,y=v+c*(m+1),A=v+1+c*(m+1),E=v+1+c*m;f.push(b,y,E),f.push(y,A,E)}this.setIndex(f),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Rr=class n extends mn{constructor(t=new Ts([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ae(s,3)),this.setAttribute("normal",new Ae(r,3)),this.setAttribute("uv",new Ae(a,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,g=u.holes;fr.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];fr.isClockWise(v)===!0&&(g[p]=v.reverse())}let x=fr.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=x.length;p<m;p++){let v=x[p],b=v[0]+d,y=v[1]+d,A=v[2]+d;i.push(b,y,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return M0(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function M0(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Rs=class n extends mn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,u=new F,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let v=[],b=m/i,y=a+b*o,A=t*Math.cos(y),E=Math.sqrt(t*t-A*A),_=0;m===0&&a===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let L=T/e,C=s+L*r;d.x=-E*Math.cos(C),d.y=A,d.z=E*Math.sin(C),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(L+_,1-b),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let b=h[m][v+1],y=h[m][v],A=h[m+1][v],E=h[m+1][v+1];(m!==0||a>0)&&f.push(b,y,E),(m!==i-1||l<Math.PI)&&f.push(y,A,E)}this.setIndex(f),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ua=class n extends mn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new F,f=new F,g=new F;for(let x=0;x<=i;x++){let p=a+x/i*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,b=(s+1)*(x-1)+p,y=(s+1)*x+p;l.push(m,v,y),l.push(v,b,y)}this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ds(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Sf(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Sf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function gn(n){let t={};for(let e=0;e<n.length;e++){let i=Ds(n[e]);for(let s in i)t[s]=i[s]}return t}function Sf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function S0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Fu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Ac={clone:Ds,merge:gn},w0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w0,this.fragmentShader=E0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=S0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[i].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new be().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Tl=class extends Ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fa=class extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Al=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rl=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function tl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Qi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cl=class extends Qi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jh:r=t,o=2*e-i;break;case Kh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case jh:a=t,l=2*i-e;break;case Kh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,m=-u*p+2*u*x-u*g,v=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,b=(-1-f)*p+(1.5+f)*x+.5*g,y=f*p-f*x;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+v*a[c+A]+b*a[l+A]+y*a[d+A];return r}},Pl=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Il=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ll=class extends Qi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(s-e),x=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let x=a[c+g],p=a[l+g],m=f*u+g*2,v=d[m],b=d[m+1],y=t*u+g*2,A=h[y],E=h[y+1],_=A0(i,e,v,A,s);r[g]=xp(_,x,b,E,p)}return r}};function xp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function T0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function A0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=xp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=T0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Gn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cr(e,this.TimeBufferType),this.values=cr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:cr(t.times,Array),values:cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),tl(t.settings)&&(i.settings={inTangents:cr(t.settings.inTangents,Array),outTangents:cr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case da:e=this.InterpolantFactoryMethodDiscrete;break;case pl:e=this.InterpolantFactoryMethodLinear;break;case sl:e=this.InterpolantFactoryMethodSmooth;break;case Zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;tl(this.settings)&&(wf(this.settings.inTangents,t),wf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;tl(this.settings)&&(Ef(this.settings.inTangents,t),Ef(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_g(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Ef(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=pl;var ts=class extends Gn{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=da;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};Dl.prototype.ValueTypeName="color";var Nl=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};Nl.prototype.ValueTypeName="number";var Ul=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Oa=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Gn{constructor(t,e,i){super(t,e,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=da;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};Fl.prototype.ValueTypeName="vector";var Ol=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vp=new Ol,Bl=class{constructor(t){this.manager=t!==void 0?t:vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ba=class extends En{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ka=class extends Ba{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yh=new be,Tf=new F,Af=new F,kl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Tf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tf),Af.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Af),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Yh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===gr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Yh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},el=new F,nl=new kn,fi=new F,za=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(el,nl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,nl,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(el,nl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,nl,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zi=new F,Rf=new dt,Cf=new dt,bn=class extends za{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,Rf,Cf),e.subVectors(Cf,Rf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(la*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ha=class extends za{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nu=class extends kl{constructor(){super(new Ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Va=class extends Ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var hr=-90,ur=1,Cr=class extends En{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(hr,ur,t,e);s.layers=this.layers,this.add(s);let r=new bn(hr,ur,t,e);r.layers=this.layers,this.add(r);let a=new bn(hr,ur,t,e);a.layers=this.layers,this.add(a);let o=new bn(hr,ur,t,e);o.layers=this.layers,this.add(o);let l=new bn(hr,ur,t,e);l.layers=this.layers,this.add(l);let c=new bn(hr,ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},zl=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ou="\\[\\]\\.:\\/",R0=new RegExp("["+Ou+"]","g"),Bu="[^"+Ou+"]",C0="[^"+Ou.replace("\\.","")+"]",P0=/((?:WC+[\/:])*)/.source.replace("WC",Bu),I0=/(WCOD+)?/.source.replace("WCOD",C0),L0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bu),D0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bu),N0=new RegExp("^"+P0+I0+L0+D0+"$"),U0=["material","materials","bones","map"],il=["__proto__","constructor","prototype"],iu=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(R0,"")}static parseTrackName(t){let e=N0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);U0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(il.includes(i)||il.includes(e.objectIndex)||il.includes(s)||il.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=iu;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var Pr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Wu=class Wu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Wu.prototype.isMatrix2=!0;var su=Wu;var Ga=class extends si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},Pi=F0();function F0(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function O0(n){Math.abs(n)>65504&&Ht("DataUtils.toHalfFloat(): Value out of range."),n=ne(n,-65504,65504),Pi.floatView[0]=n;let t=Pi.uint32View[0],e=t>>23&511;return Pi.baseTable[e]+((t&8388607)>>Pi.shiftTable[e])}function B0(n){let t=n>>10;return Pi.uint32View[0]=Pi.mantissaTable[Pi.offsetTable[t]+(n&1023)]+Pi.exponentTable[t],Pi.floatView[0]}var Wa=class{static toHalfFloat(t){return O0(t)}static fromHalfFloat(t){return B0(t)}};function ku(n,t,e,i){let s=k0(i);switch(e){case Su:return n*t;case Eu:return n*t/s.components*s.byteLength;case Xl:return n*t/s.components*s.byteLength;case as:return n*t*2/s.components*s.byteLength;case ql:return n*t*2/s.components*s.byteLength;case wu:return n*t*3/s.components*s.byteLength;case Wn:return n*t*4/s.components*s.byteLength;case Yl:return n*t*4/s.components*s.byteLength;case Ja:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ka:case Qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jl:case Kl:return Math.max(n,16)*Math.max(t,8)/4;case Zl:case jl:return Math.max(n,8)*Math.max(t,8)/2;case Ql:case tc:case nc:case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ec:case to:case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case _c:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case vc:case yc:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Mc:case Sc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case eo:case wc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function k0(n){switch(n){case Dn:case vu:return{byteLength:1,components:1};case Dr:case yu:case Rn:return{byteLength:2,components:1};case Wl:case $l:return{byteLength:2,components:4};case ri:case Gl:case Zn:return{byteLength:4,components:1};case bu:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function H0(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let x=u[f],p=u[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,u[f]=p)}u.length=f+1;for(let g=0,x=u.length;g<x;g++){let p=u[g];n.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var V0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,W0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,j0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,e_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,n_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,l_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,c_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,h_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,u_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,d_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,f_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,__="gl_FragColor = linearToOutputTexel( gl_FragColor );",x_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,y_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,b_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,M_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,w_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,C_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,D_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,N_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,k_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,z_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,H_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,V_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,W_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,j_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_x=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Tx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ux=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Fx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Yx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Jx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ev=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,nv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,av=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ov=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,lv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,dv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,gv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_v=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,re={alphahash_fragment:V0,alphahash_pars_fragment:G0,alphamap_fragment:W0,alphamap_pars_fragment:$0,alphatest_fragment:X0,alphatest_pars_fragment:q0,aomap_fragment:Y0,aomap_pars_fragment:Z0,batching_pars_vertex:J0,batching_vertex:j0,begin_vertex:K0,beginnormal_vertex:Q0,bsdfs:t_,iridescence_fragment:e_,bumpmap_pars_fragment:n_,clipping_planes_fragment:i_,clipping_planes_pars_fragment:s_,clipping_planes_pars_vertex:r_,clipping_planes_vertex:a_,color_fragment:o_,color_pars_fragment:l_,color_pars_vertex:c_,color_vertex:h_,common:u_,defaultnormal_vertex:d_,displacementmap_pars_vertex:f_,displacementmap_vertex:p_,emissivemap_fragment:m_,emissivemap_pars_fragment:g_,colorspace_fragment:__,colorspace_pars_fragment:x_,envmap_fragment:v_,envmap_common_pars_fragment:y_,envmap_pars_fragment:b_,envmap_pars_vertex:M_,envmap_physical_pars_fragment:D_,envmap_vertex:S_,fog_vertex:w_,fog_pars_vertex:E_,fog_fragment:T_,fog_pars_fragment:A_,gradientmap_pars_fragment:R_,lightmap_pars_fragment:C_,lights_lambert_fragment:P_,lights_lambert_pars_fragment:I_,lights_pars_begin:L_,lights_toon_fragment:N_,lights_toon_pars_fragment:U_,lights_phong_fragment:F_,lights_phong_pars_fragment:O_,lights_physical_fragment:B_,lights_physical_pars_fragment:k_,lights_fragment_begin:z_,lights_fragment_maps:H_,lights_fragment_end:V_,lightprobes_pars_fragment:G_,logdepthbuf_fragment:W_,logdepthbuf_pars_fragment:$_,logdepthbuf_pars_vertex:X_,logdepthbuf_vertex:q_,map_fragment:Y_,map_pars_fragment:Z_,map_particle_fragment:J_,map_particle_pars_fragment:j_,metalnessmap_fragment:K_,metalnessmap_pars_fragment:Q_,morphinstance_vertex:tx,morphcolor_vertex:ex,morphnormal_vertex:nx,morphtarget_pars_vertex:ix,morphtarget_vertex:sx,normal_fragment_begin:rx,normal_fragment_maps:ax,normal_pars_fragment:ox,normal_pars_vertex:lx,normal_vertex:cx,normalmap_pars_fragment:hx,clearcoat_normal_fragment_begin:ux,clearcoat_normal_fragment_maps:dx,clearcoat_pars_fragment:fx,iridescence_pars_fragment:px,opaque_fragment:mx,packing:gx,premultiplied_alpha_fragment:_x,project_vertex:xx,dithering_fragment:vx,dithering_pars_fragment:yx,roughnessmap_fragment:bx,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:Sx,shadowmap_pars_vertex:wx,shadowmap_vertex:Ex,shadowmask_pars_fragment:Tx,skinbase_vertex:Ax,skinning_pars_vertex:Rx,skinning_vertex:Cx,skinnormal_vertex:Px,specularmap_fragment:Ix,specularmap_pars_fragment:Lx,tonemapping_fragment:Dx,tonemapping_pars_fragment:Nx,transmission_fragment:Ux,transmission_pars_fragment:Fx,uv_pars_fragment:Ox,uv_pars_vertex:Bx,uv_vertex:kx,worldpos_vertex:zx,background_vert:Hx,background_frag:Vx,backgroundCube_vert:Gx,backgroundCube_frag:Wx,cube_vert:$x,cube_frag:Xx,depth_vert:qx,depth_frag:Yx,distance_vert:Zx,distance_frag:Jx,equirect_vert:jx,equirect_frag:Kx,linedashed_vert:Qx,linedashed_frag:tv,meshbasic_vert:ev,meshbasic_frag:nv,meshlambert_vert:iv,meshlambert_frag:sv,meshmatcap_vert:rv,meshmatcap_frag:av,meshnormal_vert:ov,meshnormal_frag:lv,meshphong_vert:cv,meshphong_frag:hv,meshphysical_vert:uv,meshphysical_frag:dv,meshtoon_vert:fv,meshtoon_frag:pv,points_vert:mv,points_frag:gv,shadow_vert:_v,shadow_frag:xv,sprite_vert:vv,sprite_frag:yv},ro=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new wa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Hn(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:Cs});r.uniforms.tEquirect.value=e;let a=new Be(s,r),o=e.minFilter;return e.minFilter===Is&&(e.minFilter=an),new Cr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Pc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new Be(new Hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ui||t.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ic(n,t,e){return new ro(n,{minFilter:Is,generateMipmaps:t,type:Rn,colorSpace:fa,depthBuffer:e})}function Ur(n,t,e){return new Ln({name:n,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:Tn,blending:Cs,depthTest:!1,depthWrite:!1})}function yp(n){return Ur(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bp(n){return Ur(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bv=256,Mp=256,Mv=512,qu=class{constructor(t){this._cubeMapGenerator=new Pc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(no(6/r),16),bv),o=Math.min(2*a,Mp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ic(a,!1,!1),i.texture.minFilter=an);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Sv());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ui||t.mapping===rs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(no(s),Mp),Mv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ic(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Sv(){return Ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var bt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},yi={basic:{uniforms:gn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:gn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:gn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:gn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:gn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:gn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:gn([bt.points,bt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:gn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:gn([bt.common,bt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:gn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:gn([bt.sprite,bt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:gn([bt.common,bt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:gn([bt.lights,bt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};yi.physical={uniforms:gn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Rc={r:0,b:0,g:0},wv=new be,Vp=new Jt;Vp.set(-1,0,0,0,1,0,0,0,1);function Ev(n,t,e,i,s,r){let a=new Vt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function x(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let _=E.mapping;(_===Ui||_===rs||_===Ya||_===Za)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(A):E=t.get(E)}return E}function p(A){let E=A.background,_=f.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(A,_));let T=A.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==T){let L=E.image;if(!(L&&(E.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new qu(n)),_.renderTarget=g.fromTexture(E,T,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function m(A){let E=!1,_=x(A);_===null?b(a,o):_&&_.isColor&&(b(_,1),E=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(A,E){let _=x(E);_&&_.isCubeTexture?(c===void 0&&(c=new Be(new Hn(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Ds(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vp),c.material.toneMapped=he.getTransfer(_.colorSpace)!==xe,(h!==_||d!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Be(new Ki(2,2),new Ln({name:"BackgroundMaterial",uniforms:Ds(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=he.getTransfer(_.colorSpace)!==xe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,E){A.getRGB(Rc,Fu(n)),e.buffers.color.setClear(Rc.r,Rc.g,Rc.b,E,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),o=E,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,b(a,o)},render:m,addToRenderList:v,dispose:y}}function Tv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(O,D,U,z,q){let J=!1,V=d(O,z,U,D);r!==V&&(r=V,c(r.object)),J=f(O,z,U,q),J&&g(O,z,U,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,y(O,D,U,z),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function d(O,D,U,z){let q=z.wireframe===!0,J=i[D.id];J===void 0&&(J={},i[D.id]=J);let V=O.isInstancedMesh===!0?O.id:0,B=J[V];B===void 0&&(B={},J[V]=B);let k=B[U.id];k===void 0&&(k={},B[U.id]=k);let G=k[q];return G===void 0&&(G=u(l()),k[q]=G),G}function u(O){let D=[],U=[],z=[];for(let q=0;q<e;q++)D[q]=0,U[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:z,object:O,attributes:{},index:null}}function f(O,D,U,z){let q=r.attributes,J=D.attributes,V=0,B=U.getAttributes();for(let k in B)if(B[k].location>=0){let Z=q[k],tt=J[k];if(tt===void 0&&(k==="instanceMatrix"&&O.instanceMatrix&&(tt=O.instanceMatrix),k==="instanceColor"&&O.instanceColor&&(tt=O.instanceColor)),Z===void 0||Z.attribute!==tt||tt&&Z.data!==tt.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function g(O,D,U,z){let q={},J=D.attributes,V=0,B=U.getAttributes();for(let k in B)if(B[k].location>=0){let Z=J[k];Z===void 0&&(k==="instanceMatrix"&&O.instanceMatrix&&(Z=O.instanceMatrix),k==="instanceColor"&&O.instanceColor&&(Z=O.instanceColor));let tt={};tt.attribute=Z,Z&&Z.data&&(tt.data=Z.data),q[k]=tt,V++}r.attributes=q,r.attributesNum=V,r.index=z}function x(){let O=r.newAttributes;for(let D=0,U=O.length;D<U;D++)O[D]=0}function p(O){m(O,0)}function m(O,D){let U=r.newAttributes,z=r.enabledAttributes,q=r.attributeDivisors;U[O]=1,z[O]===0&&(n.enableVertexAttribArray(O),z[O]=1),q[O]!==D&&(n.vertexAttribDivisor(O,D),q[O]=D)}function v(){let O=r.newAttributes,D=r.enabledAttributes;for(let U=0,z=D.length;U<z;U++)D[U]!==O[U]&&(n.disableVertexAttribArray(U),D[U]=0)}function b(O,D,U,z,q,J,V){V===!0?n.vertexAttribIPointer(O,D,U,q,J):n.vertexAttribPointer(O,D,U,z,q,J)}function y(O,D,U,z){x();let q=z.attributes,J=U.getAttributes(),V=D.defaultAttributeValues;for(let B in J){let k=J[B];if(k.location>=0){let G=q[B];if(G===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&(G=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&(G=O.instanceColor)),G!==void 0){let Z=G.normalized,tt=G.itemSize,ct=t.get(G);if(ct===void 0)continue;let $=ct.buffer,nt=ct.type,lt=ct.bytesPerElement,St=nt===n.INT||nt===n.UNSIGNED_INT||G.gpuType===Gl;if(G.isInterleavedBufferAttribute){let ht=G.data,Tt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,ye=G.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Pt=0;Pt<k.locationSize;Pt++)m(k.location+Pt,ht.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Pt=0;Pt<k.locationSize;Pt++)p(k.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Pt=0;Pt<k.locationSize;Pt++)b(k.location+Pt,tt/k.locationSize,nt,Z,Tt*lt,(ye+tt/k.locationSize*Pt)*lt,St)}else{if(G.isInstancedBufferAttribute){for(let ht=0;ht<k.locationSize;ht++)m(k.location+ht,G.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ht=0;ht<k.locationSize;ht++)p(k.location+ht);n.bindBuffer(n.ARRAY_BUFFER,$);for(let ht=0;ht<k.locationSize;ht++)b(k.location+ht,tt/k.locationSize,nt,Z,tt*lt,tt/k.locationSize*ht*lt,St)}}else if(V!==void 0){let Z=V[B];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(k.location,Z);break;case 3:n.vertexAttrib3fv(k.location,Z);break;case 4:n.vertexAttrib4fv(k.location,Z);break;default:n.vertexAttrib1fv(k.location,Z)}}}}v()}function A(){L();for(let O in i){let D=i[O];for(let U in D){let z=D[U];for(let q in z){let J=z[q];for(let V in J)h(J[V].object),delete J[V];delete z[q]}}delete i[O]}}function E(O){if(i[O.id]===void 0)return;let D=i[O.id];for(let U in D){let z=D[U];for(let q in z){let J=z[q];for(let V in J)h(J[V].object),delete J[V];delete z[q]}}delete i[O.id]}function _(O){for(let D in i){let U=i[D];for(let z in U){let q=U[z];if(q[O.id]===void 0)continue;let J=q[O.id];for(let V in J)h(J[V].object),delete J[V];delete q[O.id]}}}function T(O){for(let D in i){let U=i[D],z=O.isInstancedMesh===!0?O.id:0,q=U[z];if(q!==void 0){for(let J in q){let V=q[J];for(let B in V)h(V[B].object),delete V[B];delete q[J]}delete U[z],Object.keys(U).length===0&&delete i[D]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Av(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Rv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Wn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Dn&&_!==Zn&&!T&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:A,samples:E}}function Cv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new yn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,b=v*4,y=m.clippingState||null;l.value=y,y=h(g,u,b,f);for(let A=0;A!==b;++A)y[A]=e[A];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,y=f;b!==x;++b,y+=4)a.copy(d[b]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Sp=256,Pv=3,Iv=20,Gp=256,Wp=16,Lv=3,Dv=new F,Nv=new Vt,Lc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Dv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Nv));let p=new Cr(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Sp,no(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===rs?this._setSize(t.image.length===0?Sp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ic(t,!1,!1),i=Math.log2(t)-Pv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ic(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Uv(),this._integrationMaterial=Fv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Lv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Gp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ov());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Uv(){return Ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Fv(){return Ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ov(){return Ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Iv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Bv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ya||f===Za)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new ro(g.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Ya||f===Za,x=f===Ui||f===rs;if(g||x){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Lc(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Lc(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Ya?u.mapping=Ui:f===Za&&(u.mapping=rs),u}function l(u){let f=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function kv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&mi("WebGLRenderer: "+i+" extension not supported."),s}}}function zv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function d(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,b=p.count>=65535?ba:ya,y=new b(Math.ceil(v/3)*6,1),A=y.array;if(x!==null){let _=x.array;m=x.version;for(let T=0,L=0;T<v;T+=3){let C=_[T+0],O=_[T+1],D=_[T+2];A[L++]=C,A[L++]=O,A[L++]=O,A[L++]=D,A[L++]=D,A[L++]=C}}else{m=p.version;for(let _=0,T=0;_<v;_+=3){let L=_+0,C=_+1,O=_+2;A[T++]=L,A[T++]=C,A[T++]=C,A[T++]=O,A[T++]=O,A[T++]=L}}y.version=m;let E=r.get(g);E&&t.remove(E),r.set(g,y)}function u(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Hv(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Vv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Gv(n,t,e){let i=new WeakMap,s=new Me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let L=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*A*4*d),_=new _a(E,y,A,d);_.type=Zn,_.needsUpdate=!0;let T=b*4;for(let C=0;C<d;C++){let O=p[C],D=m[C],U=v[C],z=y*A*4*C;for(let q=0;q<O.count;q++){let J=q*T;f===!0&&(s.fromBufferAttribute(O,q),E[z+J+0]=s.x,E[z+J+1]=s.y,E[z+J+2]=s.z,E[z+J+3]=0),g===!0&&(s.fromBufferAttribute(D,q),E[z+J+4]=s.x,E[z+J+5]=s.y,E[z+J+6]=s.z,E[z+J+7]=0),x===!0&&(s.fromBufferAttribute(U,q),E[z+J+8]=s.x,E[z+J+9]=s.y,E[z+J+10]=s.z,E[z+J+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new dt(y,A)},i.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Wv(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var $v={[uu]:"LINEAR_TONE_MAPPING",[du]:"REINHARD_TONE_MAPPING",[fu]:"CINEON_TONE_MAPPING",[pu]:"ACES_FILMIC_TONE_MAPPING",[gu]:"AGX_TONE_MAPPING",[qa]:"NEUTRAL_TONE_MAPPING",[mu]:"CUSTOM_TONE_MAPPING"};function Xv(n,t,e,i,s,r){let a=new wn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new mn;h.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let d=new Tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Be(h,d),f=new Ha(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,v=null,b=[],y=!1,A=performance.now();this.setSize=function(E,_){a.setSize(E,_),o!==null&&o.setSize(E,_),l!==null&&l.setSize(E,_);for(let T=0;T<b.length;T++){let L=b[T];L.setSize&&L.setSize(E,_)}},this.setEffects=function(E){b=E,y=b.length>0&&b[0].isRenderPass===!0;let _=a.width,T=a.height;b.length>0&&o===null&&(o=new wn(_,T,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(_,T,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&b.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Ni(_,T),r===!0&&(c.format=xi,c.type=Ls)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<b.length;C++){let O=b[C];O.setSize&&O.setSize(_,T),L&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(E,_){if(p||E.toneMapping===_i&&b.length===0)return!1;if(v=_,_!==null){let T=_.width,L=_.height;(a.width!==T||a.height!==L)&&this.setSize(T,L)}return y===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=_i,!0},this.hasRenderPass=function(){return y},this.end=function(E){E.toneMapping=m,p=!0;let _=performance.now(),T=(_-A)/1e3;A=_;let L=a,C=o;for(let O=0;O<b.length;O++){let D=b[O];D.enabled!==!1&&(D.render(E,C,L,T),D.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(g!==E.outputColorSpace||x!==E.toneMapping){g=E.outputColorSpace,x=E.toneMapping,d.defines={},he.getTransfer(g)===xe&&(d.defines.SRGB_TRANSFER="");let O=$v[x];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,E.setRenderTarget(v),E.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var $p=new Sn,Xp=new Ni(1,1),qp=new Ea(1),Yp=new _a,Zp=new _l,Jp=new wa,wp=[],Ep=[],Tp=new Float32Array(16),Ap=new Float32Array(9),Rp=new Float32Array(4);function Fr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=wp[s];if(r===void 0&&(r=new Float32Array(s),wp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Nc(n,t){let e=Ep[t];e===void 0&&(e=new Int32Array(t),Ep[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function qv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function jv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Rp.set(i),n.uniformMatrix2fv(this.addr,!1,Rp),Ye(e,i)}}function Kv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Ap.set(i),n.uniformMatrix3fv(this.addr,!1,Ap),Ye(e,i)}}function Qv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Tp.set(i),n.uniformMatrix4fv(this.addr,!1,Tp),Ye(e,i)}}function ty(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function sy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function Uc(n){return n.version===0&&(n.compareFunction=Ru,n.needsUpdate=!0),n}function ly(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Uc(Xp):r=$p,e.setTexture2D(t||r,s)}function cy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Zp,s)}function hy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Uc(qp):r=Jp,e.setTextureCube(t||r,s)}function uy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Yp,s)}function dy(n){switch(n){case 5126:return qv;case 35664:return Yv;case 35665:return Zv;case 35666:return Jv;case 35674:return jv;case 35675:return Kv;case 35676:return Qv;case 5124:case 35670:return ty;case 35667:case 35671:return ey;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return ry;case 36295:return ay;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return uy}}function fy(n,t){n.uniform1fv(this.addr,t)}function py(n,t){let e=Fr(t,this.size,2);n.uniform2fv(this.addr,e)}function my(n,t){let e=Fr(t,this.size,3);n.uniform3fv(this.addr,e)}function gy(n,t){let e=Fr(t,this.size,4);n.uniform4fv(this.addr,e)}function _y(n,t){let e=Fr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function xy(n,t){let e=Fr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function vy(n,t){let e=Fr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function yy(n,t){n.uniform1iv(this.addr,t)}function by(n,t){n.uniform2iv(this.addr,t)}function My(n,t){n.uniform3iv(this.addr,t)}function Sy(n,t){n.uniform4iv(this.addr,t)}function wy(n,t){n.uniform1uiv(this.addr,t)}function Ey(n,t){n.uniform2uiv(this.addr,t)}function Ty(n,t){n.uniform3uiv(this.addr,t)}function Ay(n,t){n.uniform4uiv(this.addr,t)}function Ry(n,t,e){let i=this.cache,s=t.length,r=Nc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Uc(Xp):a=$p;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Cy(n,t,e){let i=this.cache,s=t.length,r=Nc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zp,r[a])}function Py(n,t,e){let i=this.cache,s=t.length,r=Nc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Uc(qp):a=Jp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Iy(n,t,e){let i=this.cache,s=t.length,r=Nc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yp,r[a])}function Ly(n){switch(n){case 5126:return fy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return _y;case 35675:return xy;case 35676:return vy;case 5124:case 35670:return yy;case 35667:case 35671:return by;case 35668:case 35672:return My;case 35669:case 35673:return Sy;case 5125:return wy;case 36294:return Ey;case 36295:return Ty;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Ry;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Py;case 36289:case 36303:case 36311:case 36292:return Iy}}var Yu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=dy(e.type)}},Zu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ly(e.type)}},Ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},$u=/(\w+)(\])?(\[|\.)?/g;function Cp(n,t){n.seq.push(t),n.map[t.id]=t}function Dy(n,t,e){let i=n.name,s=i.length;for($u.lastIndex=0;;){let r=$u.exec(i),a=$u.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cp(e,c===void 0?new Yu(o,n,t):new Zu(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Ju(o),Cp(e,d)),e=d}}}var Nr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Dy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Pp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ny=37297,Uy=0;function Fy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ip=new Jt;function Oy(n){he._getMatrix(Ip,he.workingColorSpace,n);let t=`mat3( ${Ip.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case pa:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Lp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Fy(n.getShaderSource(t),o)}else return r}function By(n,t){let e=Oy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ky={[uu]:"Linear",[du]:"Reinhard",[fu]:"Cineon",[pu]:"ACESFilmic",[gu]:"AgX",[qa]:"Neutral",[mu]:"Custom"};function zy(n,t){let e=ky[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cc=new F;function Hy(){he.getLuminanceCoefficients(Cc);let n=Cc.x.toFixed(4),t=Cc.y.toFixed(4),e=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function Gy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Wy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function so(n){return n!==""}function Dp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Np(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $y=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(n){return n.replace($y,Xy)}function Xy(n,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ju(e)}var qy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Up(n){return n.replace(qy,Yy)}function Yy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Zy={[$a]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function Jy(n){return Zy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jy={[rs]:"ENVMAP_MODE_REFRACTION"};function Ky(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":jy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qy={[hu]:"ENVMAP_BLENDING_MULTIPLY",[jf]:"ENVMAP_BLENDING_MIX",[Kf]:"ENVMAP_BLENDING_ADD"};function tb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Qy[n.combine]||"ENVMAP_BLENDING_NONE"}function eb(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Jy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ky(e),d=tb(e),u=Vy(e),f=Gy(r),g=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(so).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(so).join(`
`),p.length>0&&(p+=`
`)):(x=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),p=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?re.tonemapping_pars_fragment:"",e.toneMapping!==_i?zy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,By("linearToOutputTexel",e.outputColorSpace),Hy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(so).join(`
`)),a=ju(a),a=Dp(a,e),a=Np(a,e),o=ju(o),o=Dp(o,e),o=Np(o,e),a=Up(a),o=Up(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+x+a,b=m+p+o,y=Pp(s,s.VERTEX_SHADER,v),A=Pp(s,s.FRAGMENT_SHADER,b);s.attachShader(g,y),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(A)||"",z=O.trim(),q=D.trim(),J=U.trim(),V=!0,B=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,A);else{let k=Lp(s,y,"vertex"),G=Lp(s,A,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+k+`
`+G)}else z!==""?Ht("WebGLProgram: Program Info Log:",z):(q===""||J==="")&&(B=!1);B&&(C.diagnostics={runnable:V,programLog:z,vertexShader:{log:q,prefix:x},fragmentShader:{log:J,prefix:p}})}s.deleteShader(y),s.deleteShader(A),_=new Nr(s,g),T=Wy(s,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,Ny)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Uy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=A,this}var nb=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qu(t),e.set(t,i)),i}},Qu=class{constructor(t){this.id=nb++,this.code=t,this.usedTimes=0}};function ib(n){return n===as||n===to||n===eo}function sb(n,t,e,i,s,r){let a=new xa,o=new Ku,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,T,L,C,O,D){let U=C.fog,z=O.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=t.get(_.envMap||q,J),B=u[_.type],k=i.precision;_.precision!==null&&(k=i.getMaxPrecision(_.precision),k!==_.precision&&Ht("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));let G=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Z=G!==void 0?G.length:0,tt=0;z.morphAttributes.position!==void 0&&(tt=1),z.morphAttributes.normal!==void 0&&(tt=2),z.morphAttributes.color!==void 0&&(tt=3);let ct,$,nt,lt;if(B){let yt=yi[B];ct=yt.vertexShader,$=yt.fragmentShader}else{ct=_.vertexShader,$=_.fragmentShader;let yt=o.getVertexShaderStage(_),se=o.getFragmentShaderStage(_);o.update(_,yt,se),nt=yt.id,lt=se.id}let St=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),Tt=O.isInstancedMesh===!0,ye=O.isBatchedMesh===!0,Pt=!!_.map,ae=!!_.matcap,_e=!!V,Zt=_e&&V.isPMREMTexture===!0,De=!!_.aoMap,we=!!_.lightMap,cn=!!_.bumpMap&&_.wireframe===!1,de=!!_.normalMap,nn=!!_.displacementMap,He=!!_.emissiveMap,hn=!!_.metalnessMap,Et=!!_.roughnessMap,Ot=_.anisotropy>0,I=_.clearcoat>0,Xt=_.diffuseRoughness>0,Ft=_.dispersion>0,ee=_.retroreflectivity>0,it=_.iridescence>0,fe=_.sheen>0,zt=_.transmission>0,Gt=Ot&&!!_.anisotropyMap,R=I&&!!_.clearcoatMap,M=I&&!!_.clearcoatNormalMap,H=I&&!!_.clearcoatRoughnessMap,st=Xt&&!!_.diffuseRoughnessMap,et=it&&!!_.iridescenceMap,ft=it&&!!_.iridescenceThicknessMap,pt=fe&&!!_.sheenColorMap,Q=fe&&!!_.sheenRoughnessMap,j=!!_.specularMap,mt=!!_.specularColorMap,At=!!_.specularIntensityMap,P=zt&&!!_.transmissionMap,K=zt&&!!_.thicknessMap,at=!!_.gradientMap,ut=!!_.alphaMap,xt=_.alphaTest>0,vt=!!_.alphaHash,qt=!!_.extensions,ot=_i;_.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(ot=n.toneMapping);let ie=Zt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Dt={shaderID:B,shaderType:_.type,shaderName:_.name,vertexShader:ct,fragmentShader:$,defines:_.defines,customVertexShaderID:nt,customFragmentShaderID:lt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:ye,batchingColor:ye&&O._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&O.instanceColor!==null,instancingMorph:Tt&&O.morphTexture!==null,outputColorSpace:St===null?n.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Pt,matcap:ae,envMap:_e,envMapMode:_e&&V.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?ie.length-1:null,envMapSize:Zt?ie[0].width:null,aoMap:De,lightMap:we,bumpMap:cn,normalMap:de,displacementMap:nn,emissiveMap:He,normalMapObjectSpace:de&&_.normalMapType===ep,normalMapTangentSpace:de&&_.normalMapType===Ec,packedNormalMap:de&&_.normalMapType===Ec&&ib(_.normalMap.format),metalnessMap:hn,roughnessMap:Et,anisotropy:Ot,anisotropyMap:Gt,clearcoat:I,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:Xt,diffuseRoughnessMap:st,dispersion:Ft,retroreflection:ee,iridescence:it,iridescenceMap:et,iridescenceThicknessMap:ft,sheen:fe,sheenColorMap:pt,sheenRoughnessMap:Q,specularMap:j,specularColorMap:mt,specularIntensityMap:At,transmission:zt,transmissionMap:P,thicknessMap:K,gradientMap:at,opaque:_.transparent===!1&&_.blending===Lr&&_.alphaToCoverage===!1,alphaMap:ut,alphaTest:xt,alphaHash:vt,combine:_.combine,mapUv:Pt&&f(_.map.channel),aoMapUv:De&&f(_.aoMap.channel),lightMapUv:we&&f(_.lightMap.channel),bumpMapUv:cn&&f(_.bumpMap.channel),normalMapUv:de&&f(_.normalMap.channel),displacementMapUv:nn&&f(_.displacementMap.channel),emissiveMapUv:He&&f(_.emissiveMap.channel),metalnessMapUv:hn&&f(_.metalnessMap.channel),roughnessMapUv:Et&&f(_.roughnessMap.channel),anisotropyMapUv:Gt&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(_.sheenRoughnessMap.channel),specularMapUv:j&&f(_.specularMap.channel),specularColorMapUv:mt&&f(_.specularColorMap.channel),specularIntensityMapUv:At&&f(_.specularIntensityMap.channel),transmissionMapUv:P&&f(_.transmissionMap.channel),thicknessMapUv:K&&f(_.thicknessMap.channel),alphaMapUv:ut&&f(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(de||Ot),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(Pt||ut),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&de===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ht,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:tt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:Pt&&_.map.isVideoTexture===!0&&he.getTransfer(_.map.colorSpace)===xe,decodeVideoTextureEmissive:He&&_.emissiveMap.isVideoTexture===!0&&he.getTransfer(_.emissiveMap.colorSpace)===xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===An,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&_.extensions.multiDraw===!0||ye)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)T.push(L),T.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(p(T,_),m(T,_)),T.push(_.customProgramCacheKey),T.join()}function p(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function m(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let T=u[_.type],L;if(T){let C=yi[T];L=Ac.clone(C.uniforms)}else L=_.uniforms;return L}function b(_,T){let L=h.get(T);return L!==void 0?++L.usedTimes:(L=new eb(n,T,_,s),c.push(L),h.set(T,L)),L}function y(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:E}}function rb(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ab(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Op(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Bp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,x,p,m){let v=n[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},n[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=g,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=p,v.group=m),t++,v}function l(u,f,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);let b=o(u,f,g,x,p,m);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):e.push(b)}function c(u,f,g,x,p,m){let v=o(u,f,g,x,p,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||ab),i.length>1&&i.sort(f||Op),s.length>1&&s.sort(f||Op)}function d(){for(let u=t,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function ob(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Bp,n.set(i,[a])):s>=r.length?(a=new Bp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function lb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Vt};break;case"SpotLight":e={position:new F,direction:new F,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function cb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var hb=0;function ub(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function db(n){let t=new lb,e=cb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new be,a=new be;function o(c){let h=0,d=0,u=0,f=0,g=0,x=0,p=0,m=0,v=0,b=0,y=0,A=0,E=0,_=0,T=0,L=0;c.sort(ub);for(let O=0,D=c.length;O<D;O++){let U=c[O],z=U.color,q=U.intensity,J=U.distance,V=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===as?V=U.shadow.map.texture:V=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=z.r*q,d+=z.g*q,u+=z.b*q;else if(U.isSunLight){let B=t.get(U);if(B.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let k=U.shadow,G=e.get(U);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[g]=G,i.sunShadowMap[g]=V;let Z=k.getViewportCount();for(let tt=0;tt<Z;tt++)i.sunShadowMatrix[x+tt]=k.getMatrix(tt),i.sunShadowCascade[x+tt]=k._cascadeData[tt];x+=Z,g++}i.sun[f]=B,f++}else if(U.isDirectionalLight){let B=t.get(U);if(B.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let k=U.shadow,G=e.get(U);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=U.shadow.matrix,A++}i.directional[p]=B,p++}else if(U.isSpotLight){let B=t.get(U);B.position.setFromMatrixPosition(U.matrixWorld),B.color.copy(z).multiplyScalar(q),B.distance=J,B.coneCos=Math.cos(U.angle),B.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),B.decay=U.decay,i.spot[v]=B;let k=U.shadow;if(U.map&&(i.spotLightMap[T]=U.map,T++,k.updateMatrices(U),U.castShadow&&L++),i.spotLightMatrix[v]=k.matrix,U.castShadow){let G=e.get(U);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=V,_++}v++}else if(U.isRectAreaLight){let B=t.get(U);B.color.copy(z).multiplyScalar(q),B.halfWidth.set(U.width*.5,0,0),B.halfHeight.set(0,U.height*.5,0),i.rectArea[b]=B,b++}else if(U.isPointLight){let B=t.get(U);if(B.color.copy(U.color).multiplyScalar(U.intensity),B.distance=U.distance,B.decay=U.decay,U.castShadow){let k=U.shadow,G=e.get(U);G.shadowIntensity=k.intensity,G.shadowBias=k.bias,G.shadowNormalBias=k.normalBias,G.shadowRadius=k.radius,G.shadowMapSize=k.mapSize,G.shadowCameraNear=k.camera.near,G.shadowCameraFar=k.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=U.shadow.matrix,E++}i.point[m]=B,m++}else if(U.isHemisphereLight){let B=t.get(U);B.skyColor.copy(U.color).multiplyScalar(q),B.groundColor.copy(U.groundColor).multiplyScalar(q),i.hemi[y]=B,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==b||C.hemiLength!==y||C.numSunShadows!==g||C.numDirectionalShadows!==A||C.numPointShadows!==E||C.numSpotShadows!==_||C.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=p,i.spot.length=v,i.rectArea.length=b,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-L,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=L,C.sunLength=f,C.directionalLength=p,C.pointLength=m,C.spotLength=v,C.rectAreaLength=b,C.hemiLength=y,C.numSunShadows=g,C.numDirectionalShadows=A,C.numPointShadows=E,C.numSpotShadows=_,C.numSpotMaps=T,i.version=hb++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(y.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function kp(n){let t=new db(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fb(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kp(n),t.set(s,[o])):r>=a.length?(o=new kp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var pb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gb=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],_b=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],zp=new be,io=new F,Xu=new F;function xb(n,t,e){let i=new ji,s=new dt,r=new dt,a=new Me,o=new Al,l=new Rl,c={},h=e.maxTextureSize,d={[ss]:Tn,[Tn]:ss,[An]:An},u=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:pb,fragmentShader:mb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new mn;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Be(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$a;let m=this.type;this.render=function(E,_,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Lf&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$a);let L=n.getRenderTarget(),C=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Cs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=m!==this.type;U&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(q=>q.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,q=E.length;z<q;z++){let J=E[z],V=J.shadow;if(V===void 0){Ht("WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let B=V.getFrameExtents();s.multiply(B),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,V.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=k,V.map===null||U===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ir){if(J.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new wn(s.x,s.y,{format:as,type:Rn,minFilter:an,magFilter:an,generateMipmaps:!1}),V.map.texture.name=J.name+".shadowMap",V.map.depthTexture=new Ni(s.x,s.y,Zn),V.map.depthTexture.name=J.name+".shadowMapDepth",V.map.depthTexture.format=gi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ue,V.map.depthTexture.magFilter=Ue}else J.isPointLight?(V.map=new ro(s.x),V.map.depthTexture=new Ea(s.x,ri)):(V.map=new wn(s.x,s.y),V.map.depthTexture=new Ni(s.x,s.y,ri)),V.map.depthTexture.name=J.name+".shadowMap",V.map.depthTexture.format=gi,this.type===$a?(V.map.depthTexture.compareFunction=k?Au:Tu,V.map.depthTexture.minFilter=an,V.map.depthTexture.magFilter=an):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ue,V.map.depthTexture.magFilter=Ue);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let G=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();J.isPointLight!==!0&&V.updateMatrices(J,T);let Z=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let tt=0;tt<G;tt++){let ct=V.getCamera(tt);if(J.isPointLight){let $=V.camera,nt=V.matrix,lt=J.distance||$.far;lt!==$.far&&($.far=lt,$.updateProjectionMatrix()),io.setFromMatrixPosition(J.matrixWorld),$.position.copy(io),Xu.copy($.position),Xu.add(gb[tt]),$.up.copy(_b[tt]),$.lookAt(Xu),$.updateMatrixWorld(),nt.makeTranslation(-io.x,-io.y,-io.z),zp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V._frustum.setFromProjectionMatrix(zp,$.coordinateSystem,$.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,tt),n.clear();else{tt===0&&(n.setRenderTarget(V.map),n.clear());let $=V.getViewport(tt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),D.viewport(a)}i=V.getFrustum(tt),y(_,T,ct,J,Z,this.type)}V.isPointLightShadow!==!0&&this.type===Ir&&v(V,T),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(L,C,O)};function v(E,_){let T=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new wn(s.x,s.y,{format:as,type:Rn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,T,u,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,T,f,x,null)}function b(E,_,T,L){let C=null,O=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)C=O;else if(C=T.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=C.uuid,U=_.uuid,z=c[D];z===void 0&&(z={},c[D]=z);let q=z[U];q===void 0&&(q=C.clone(),z[U]=q,_.addEventListener("dispose",A)),C=q}if(C.visible=_.visible,C.wireframe=_.wireframe,L===Ir?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let D=n.properties.get(C);D.light=T}return C}function y(E,_,T,L,C,O){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===Ir)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let z=t.update(E),q=E.material;if(Array.isArray(q)){let J=z.groups;for(let V=0,B=J.length;V<B;V++){let k=J[V],G=q[k.materialIndex];if(G&&G.visible){let Z=b(E,G,L,O);E.onBeforeShadow(n,E,_,T,z,Z,k),n.renderBufferDirect(T,null,z,Z,E,k),E.onAfterShadow(n,E,_,T,z,Z,k)}}}else if(q.visible){let J=b(E,q,L,O);E.onBeforeShadow(n,E,_,T,z,J,null),n.renderBufferDirect(T,null,z,J,E,null),E.onAfterShadow(n,E,_,T,z,J,null)}}let U=E.children;for(let z=0,q=U.length;z<q;z++)y(U[z],_,T,L,C,O)}function A(E){E.target.removeEventListener("dispose",A);for(let T in c){let L=c[T],C=E.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function vb(n,t){function e(){let P=!1,K=new Me,at=null,ut=new Me(0,0,0,0);return{setMask:function(xt){at!==xt&&!P&&(n.colorMask(xt,xt,xt,xt),at=xt)},setLocked:function(xt){P=xt},setClear:function(xt,vt,qt,ot,ie){ie===!0&&(xt*=ot,vt*=ot,qt*=ot),K.set(xt,vt,qt,ot),ut.equals(K)===!1&&(n.clearColor(xt,vt,qt,ot),ut.copy(K))},reset:function(){P=!1,at=null,ut.set(-1,0,0,0)}}}function i(){let P=!1,K=!1,at=null,ut=null,xt=null;return{setReversed:function(vt){if(K!==vt){let qt=t.get("EXT_clip_control");vt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),K=vt;let ot=xt;xt=null,this.setClear(ot)}},getReversed:function(){return K},setTest:function(vt){vt?ht(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(vt){at!==vt&&!P&&(n.depthMask(vt),at=vt)},setFunc:function(vt){if(K&&(vt=up[vt]),ut!==vt){switch(vt){case al:n.depthFunc(n.NEVER);break;case ol:n.depthFunc(n.ALWAYS);break;case ll:n.depthFunc(n.LESS);break;case pr:n.depthFunc(n.LEQUAL);break;case cl:n.depthFunc(n.EQUAL);break;case hl:n.depthFunc(n.GEQUAL);break;case ul:n.depthFunc(n.GREATER);break;case dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=vt}},setLocked:function(vt){P=vt},setClear:function(vt){xt!==vt&&(xt=vt,K&&(vt=1-vt),n.clearDepth(vt))},reset:function(){P=!1,at=null,ut=null,xt=null,K=!1}}}function s(){let P=!1,K=null,at=null,ut=null,xt=null,vt=null,qt=null,ot=null,ie=null;return{setTest:function(Dt){P||(Dt?ht(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(Dt){K!==Dt&&!P&&(n.stencilMask(Dt),K=Dt)},setFunc:function(Dt,yt,se){(at!==Dt||ut!==yt||xt!==se)&&(n.stencilFunc(Dt,yt,se),at=Dt,ut=yt,xt=se)},setOp:function(Dt,yt,se){(vt!==Dt||qt!==yt||ot!==se)&&(n.stencilOp(Dt,yt,se),vt=Dt,qt=yt,ot=se)},setLocked:function(Dt){P=Dt},setClear:function(Dt){ie!==Dt&&(n.clearStencil(Dt),ie=Dt)},reset:function(){P=!1,K=null,at=null,ut=null,xt=null,vt=null,qt=null,ot=null,ie=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,b=null,y=null,A=null,E=null,_=null,T=new Vt(0,0,0),L=0,C=!1,O=null,D=null,U=null,z=null,q=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,B=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(k)[1]),V=B>=1):k.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),V=B>=2);let G=null,Z={},tt=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),$=new Me().fromArray(tt),nt=new Me().fromArray(ct);function lt(P,K,at,ut){let xt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(P,vt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<at;qt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(K+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return vt}let St={};St[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),St[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),St[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(n.DEPTH_TEST),a.setFunc(pr),de(!1),nn(ru),ht(n.CULL_FACE),we(Cs);function ht(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function Tt(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function ye(P,K){return P===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===K&&u[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),u[n.DRAW_FRAMEBUFFER]=K,u[n.READ_FRAMEBUFFER]=K,!0):u[P]===K?!1:(n.bindFramebuffer(P,K),u[P]=K,!0)}function Pt(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),u[P]||null}function ae(P,K){let at=g,ut=!1;if(P){at=f.get(K),at===void 0&&(at=[],f.set(K,at));let xt=P.textures;if(at.length!==xt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,qt=xt.length;vt<qt;vt++)at[vt]=n.COLOR_ATTACHMENT0+vt;at.length=xt.length,ut=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,ut=!0);ut&&n.drawBuffers(at)}function _e(P){return x!==P?(n.useProgram(P),x=P,!0):!1}let Zt={[Ps]:n.FUNC_ADD,[Nf]:n.FUNC_SUBTRACT,[Uf]:n.FUNC_REVERSE_SUBTRACT};Zt[Ff]=n.MIN,Zt[Of]=n.MAX;let De={[Bf]:n.ZERO,[kf]:n.ONE,[zf]:n.SRC_COLOR,[lu]:n.SRC_ALPHA,[Xf]:n.SRC_ALPHA_SATURATE,[Wf]:n.DST_COLOR,[Vf]:n.DST_ALPHA,[Hf]:n.ONE_MINUS_SRC_COLOR,[cu]:n.ONE_MINUS_SRC_ALPHA,[$f]:n.ONE_MINUS_DST_COLOR,[Gf]:n.ONE_MINUS_DST_ALPHA,[qf]:n.CONSTANT_COLOR,[Yf]:n.ONE_MINUS_CONSTANT_COLOR,[Zf]:n.CONSTANT_ALPHA,[Jf]:n.ONE_MINUS_CONSTANT_ALPHA};function we(P,K,at,ut,xt,vt,qt,ot,ie,Dt){if(P===Cs){p===!0&&(Tt(n.BLEND),p=!1);return}if(p===!1&&(ht(n.BLEND),p=!0),P!==Df){if(P!==m||Dt!==C){if((v!==Ps||A!==Ps)&&(n.blendEquation(n.FUNC_ADD),v=Ps,A=Ps),Dt)switch(P){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xa:n.blendFunc(n.ONE,n.ONE);break;case au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ou:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Wt("WebGLState: Invalid blending: ",P);break}else switch(P){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case au:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",P);break}b=null,y=null,E=null,_=null,T.set(0,0,0),L=0,m=P,C=Dt}return}xt=xt||K,vt=vt||at,qt=qt||ut,(K!==v||xt!==A)&&(n.blendEquationSeparate(Zt[K],Zt[xt]),v=K,A=xt),(at!==b||ut!==y||vt!==E||qt!==_)&&(n.blendFuncSeparate(De[at],De[ut],De[vt],De[qt]),b=at,y=ut,E=vt,_=qt),(ot.equals(T)===!1||ie!==L)&&(n.blendColor(ot.r,ot.g,ot.b,ie),T.copy(ot),L=ie),m=P,C=!1}function cn(P,K){P.side===An?Tt(n.CULL_FACE):ht(n.CULL_FACE);let at=P.side===Tn;K&&(at=!at),de(at),P.blending===Lr&&P.transparent===!1?we(Cs):we(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ut=P.stencilWrite;o.setTest(ut),ut&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),hn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(P){O!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),O=P)}function nn(P){P!==Pf?(ht(n.CULL_FACE),P!==D&&(P===ru?n.cullFace(n.BACK):P===If?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),D=P}function He(P){P!==U&&(V&&n.lineWidth(P),U=P)}function hn(P,K,at){P?(ht(n.POLYGON_OFFSET_FILL),(z!==K||q!==at)&&(z=K,q=at,a.getReversed()&&(K=-K,at=-at),n.polygonOffset(K,at))):Tt(n.POLYGON_OFFSET_FILL)}function Et(P){P?ht(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function Ot(P){P===void 0&&(P=n.TEXTURE0+J-1),G!==P&&(n.activeTexture(P),G=P)}function I(P,K,at){at===void 0&&(G===null?at=n.TEXTURE0+J-1:at=G);let ut=Z[at];ut===void 0&&(ut={type:void 0,texture:void 0},Z[at]=ut),(ut.type!==P||ut.texture!==K)&&(G!==at&&(n.activeTexture(at),G=at),n.bindTexture(P,K||St[P]),ut.type=P,ut.texture=K)}function Xt(){let P=Z[G];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ft(){try{n.compressedTexImage2D(...arguments)}catch(P){Wt("WebGLState:",P)}}function ee(){try{n.compressedTexImage3D(...arguments)}catch(P){Wt("WebGLState:",P)}}function it(){try{n.texSubImage2D(...arguments)}catch(P){Wt("WebGLState:",P)}}function fe(){try{n.texSubImage3D(...arguments)}catch(P){Wt("WebGLState:",P)}}function zt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Wt("WebGLState:",P)}}function Gt(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Wt("WebGLState:",P)}}function R(){try{n.texStorage2D(...arguments)}catch(P){Wt("WebGLState:",P)}}function M(){try{n.texStorage3D(...arguments)}catch(P){Wt("WebGLState:",P)}}function H(){try{n.texImage2D(...arguments)}catch(P){Wt("WebGLState:",P)}}function st(){try{n.texImage3D(...arguments)}catch(P){Wt("WebGLState:",P)}}function et(P){return d[P]!==void 0?d[P]:n.getParameter(P)}function ft(P,K){d[P]!==K&&(n.pixelStorei(P,K),d[P]=K)}function pt(P){$.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),$.copy(P))}function Q(P){nt.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),nt.copy(P))}function j(P,K){let at=c.get(K);at===void 0&&(at=new WeakMap,c.set(K,at));let ut=at.get(P);ut===void 0&&(ut=n.getUniformBlockIndex(K,P.name),n.uniformBlockBinding(K,ut,ut),at.set(P,ut))}function mt(P,K,at){let xt=c.get(K).get(P);l[xt]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,xt,at),l[xt]=at)}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},G=null,Z={},u={},l={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,b=null,y=null,A=null,E=null,_=null,T=new Vt(0,0,0),L=0,C=!1,O=null,D=null,U=null,z=null,q=null,$.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Tt,bindFramebuffer:ye,getBoundFramebuffer:Pt,drawBuffers:ae,useProgram:_e,setBlending:we,setMaterial:cn,setFlipSided:de,setCullFace:nn,setLineWidth:He,setPolygonOffset:hn,setScissorTest:Et,activeTexture:Ot,bindTexture:I,unbindTexture:Xt,compressedTexImage2D:Ft,compressedTexImage3D:ee,texImage2D:H,texImage3D:st,pixelStorei:ft,getParameter:et,updateUBOMapping:j,uniformBlockBinding:mt,texStorage2D:R,texStorage3D:M,texSubImage2D:it,texSubImage3D:fe,compressedTexSubImage2D:zt,compressedTexSubImage3D:Gt,scissor:pt,viewport:Q,reset:At}}function yb(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return p?new OffscreenCanvas(R,M):ma("canvas")}function v(R,M,H){let st=1,et=Gt(R);if((et.width>H||et.height>H)&&(st=H/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ft=Math.floor(st*et.width),pt=Math.floor(st*et.height);u===void 0&&(u=m(ft,pt));let Q=M?m(ft,pt):u;return Q.width=ft,Q.height=pt,Q.getContext("2d").drawImage(R,0,0,ft,pt),Ht("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ft+"x"+pt+")."),Q}else return"data"in R&&Ht("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function b(R){return R.type===Zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,M,H,st,et,ft=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pt;st&&(pt=t.get("EXT_texture_norm16"),pt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===n.RED&&(H===n.FLOAT&&(Q=n.R32F),H===n.HALF_FLOAT&&(Q=n.R16F),H===n.UNSIGNED_BYTE&&(Q=n.R8),H===n.UNSIGNED_SHORT&&pt&&(Q=pt.R16_EXT),H===n.SHORT&&pt&&(Q=pt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.R8UI),H===n.UNSIGNED_SHORT&&(Q=n.R16UI),H===n.UNSIGNED_INT&&(Q=n.R32UI),H===n.BYTE&&(Q=n.R8I),H===n.SHORT&&(Q=n.R16I),H===n.INT&&(Q=n.R32I)),M===n.RG&&(H===n.FLOAT&&(Q=n.RG32F),H===n.HALF_FLOAT&&(Q=n.RG16F),H===n.UNSIGNED_BYTE&&(Q=n.RG8),H===n.UNSIGNED_SHORT&&pt&&(Q=pt.RG16_EXT),H===n.SHORT&&pt&&(Q=pt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RG8UI),H===n.UNSIGNED_SHORT&&(Q=n.RG16UI),H===n.UNSIGNED_INT&&(Q=n.RG32UI),H===n.BYTE&&(Q=n.RG8I),H===n.SHORT&&(Q=n.RG16I),H===n.INT&&(Q=n.RG32I)),M===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),H===n.UNSIGNED_INT&&(Q=n.RGB32UI),H===n.BYTE&&(Q=n.RGB8I),H===n.SHORT&&(Q=n.RGB16I),H===n.INT&&(Q=n.RGB32I)),M===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),H===n.UNSIGNED_INT&&(Q=n.RGBA32UI),H===n.BYTE&&(Q=n.RGBA8I),H===n.SHORT&&(Q=n.RGBA16I),H===n.INT&&(Q=n.RGBA32I)),M===n.RGB&&(H===n.UNSIGNED_SHORT&&pt&&(Q=pt.RGB16_EXT),H===n.SHORT&&pt&&(Q=pt.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),M===n.RGBA){let j=ft?pa:he.getTransfer(et);H===n.FLOAT&&(Q=n.RGBA32F),H===n.HALF_FLOAT&&(Q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Q=j===xe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&pt&&(Q=pt.RGBA16_EXT),H===n.SHORT&&pt&&(Q=pt.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(R,M){let H;return R?M===null||M===ri||M===Ls?H=n.DEPTH24_STENCIL8:M===Zn?H=n.DEPTH32F_STENCIL8:M===Dr&&(H=n.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ri||M===Ls?H=n.DEPTH_COMPONENT24:M===Zn?H=n.DEPTH_COMPONENT32F:M===Dr&&(H=n.DEPTH_COMPONENT16),H}function T(R,M){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ue&&R.minFilter!==an?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function L(R){let M=new WeakRef(R);i.get(R).__ref=M,g.add(M),x.register(R,M,M)}function C(R){let M=i.get(R).__ref;M!==void 0&&(g.delete(M),x.unregister(M))}function O(R){U(R.target)}function D(R){z(R.target)}function U(R){R.removeEventListener("dispose",O),C(R),J(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function z(R){R.removeEventListener("dispose",D),C(R),B(R)}function q(){for(let R of g){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?z(M):U(M))}g.clear(),d.clear()}function J(R){let M=i.get(R);if(M.__webglInit===void 0)return;let H=R.source,st=f.get(H);if(st){let et=st[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&V(R),Object.keys(st).length===0&&f.delete(H)}i.remove(R)}function V(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let H=R.source,st=f.get(H);delete st[M.__cacheKey],a.memory.textures--}function B(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&U(H),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(M.__webglFramebuffer[et]))for(let ft=0;ft<M.__webglFramebuffer[et].length;ft++)n.deleteFramebuffer(M.__webglFramebuffer[et][ft]);else n.deleteFramebuffer(M.__webglFramebuffer[et]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[et])}else{if(Array.isArray(M.__webglFramebuffer))for(let et=0;et<M.__webglFramebuffer.length;et++)n.deleteFramebuffer(M.__webglFramebuffer[et]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let et=0;et<M.__webglColorRenderbuffer.length;et++)M.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[et]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let st=R.textures;for(let et=0,ft=st.length;et<ft;et++){let pt=i.get(st[et]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),a.memory.textures--),i.remove(st[et])}i.remove(R)}let k=0;function G(){k=0}function Z(){return k}function tt(R){k=R}function ct(){let R=k;return R>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,R}function $(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function nt(R,M){let H=i.get(R);if(R.isVideoTexture&&fe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let st=R.image;if(st===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{we(H,R,M);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function lt(R,M){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){we(H,R,M);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function St(R,M){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){we(H,R,M);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function ht(R,M){let H=i.get(R);if(R.version>0&&H.__version!==R.version){cn(H,R,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}let Tt={[mr]:n.REPEAT,[pi]:n.CLAMP_TO_EDGE,[fl]:n.MIRRORED_REPEAT},ye={[Ue]:n.NEAREST,[Vl]:n.NEAREST_MIPMAP_NEAREST,[xu]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[Qf]:n.LINEAR_MIPMAP_NEAREST,[Is]:n.LINEAR_MIPMAP_LINEAR},Pt={[ip]:n.NEVER,[Ru]:n.ALWAYS,[sp]:n.LESS,[Tu]:n.LEQUAL,[rp]:n.EQUAL,[Au]:n.GEQUAL,[ap]:n.GREATER,[op]:n.NOTEQUAL};function ae(R,M){let H=M.magFilter,st=M.minFilter;if(M.type===Zn&&M.format!==gi&&M.format!==xi&&t.has("OES_texture_float_linear")===!1&&((H!==Ue||st!==Ue&&st!==Vl)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ue,st=st!==Ue&&st!==an&&M.mipmaps.length>0?Vl:Ue),n.texParameteri(R,n.TEXTURE_WRAP_S,Tt[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Tt[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Tt[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ye[H]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ye[st]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Pt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ue||M.minFilter!==xu&&M.minFilter!==Is||M.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function _e(R,M){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",O),L(M));let st=M.source,et=f.get(st);et===void 0&&(et={},f.set(st,et));let ft=$(M);if(ft!==R.__cacheKey){et[ft]===void 0&&(et[ft]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[ft].usedTimes++;let pt=et[R.__cacheKey];pt!==void 0&&(et[R.__cacheKey].usedTimes--,pt.usedTimes===0&&V(M)),R.__cacheKey=ft,R.__webglTexture=et[ft].texture}return H}function Zt(R,M,H){return Math.floor(Math.floor(R/H)/M)}function De(R,M,H,st){let ft=R.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,H,st,M.data);else{ft.sort((At,P)=>At.start-P.start);let pt=0;for(let At=1;At<ft.length;At++){let P=ft[pt],K=ft[At],at=P.start+P.count,ut=Zt(K.start,M.width,4),xt=Zt(P.start,M.width,4);K.start<=at+1&&ut===xt&&Zt(K.start+K.count-1,M.width,4)===ut?P.count=Math.max(P.count,K.start+K.count-P.start):(++pt,ft[pt]=K)}ft.length=pt+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let At=0,P=ft.length;At<P;At++){let K=ft[At],at=Math.floor(K.start/4),ut=Math.ceil(K.count/4),xt=at%M.width,vt=Math.floor(at/M.width),qt=ut,ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(n.TEXTURE_2D,0,xt,vt,qt,ot,H,st,M.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function we(R,M,H){let st=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(st=n.TEXTURE_3D);let et=_e(R,M),ft=M.source;e.bindTexture(st,R.__webglTexture,n.TEXTURE0+H);let pt=i.get(ft);if(ft.version!==pt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ot=he.getPrimaries(he.workingColorSpace),ie=M.colorSpace===Fi?null:he.getPrimaries(M.colorSpace),Dt=M.colorSpace===Fi||ot===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let j=v(M.image,!1,s.maxTextureSize);j=zt(M,j);let mt=r.convert(M.format,M.colorSpace),At=r.convert(M.type),P=E(M.internalFormat,mt,At,M.normalized,M.colorSpace,M.isVideoTexture);ae(st,M);let K,at=M.mipmaps,ut=M.isVideoTexture!==!0,xt=pt.__version===void 0||et===!0,vt=ft.dataReady,qt=T(M,j);if(M.isDepthTexture)P=_(M.format===xi,M.type),xt&&(ut?e.texStorage2D(n.TEXTURE_2D,1,P,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,P,j.width,j.height,0,mt,At,null));else if(M.isDataTexture)if(at.length>0){ut&&xt&&e.texStorage2D(n.TEXTURE_2D,qt,P,at[0].width,at[0].height);for(let ot=0,ie=at.length;ot<ie;ot++)K=at[ot],ut?vt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,K.width,K.height,mt,At,K.data):e.texImage2D(n.TEXTURE_2D,ot,P,K.width,K.height,0,mt,At,K.data);M.generateMipmaps=!1}else ut?(xt&&e.texStorage2D(n.TEXTURE_2D,qt,P,j.width,j.height),vt&&De(M,j,mt,At)):e.texImage2D(n.TEXTURE_2D,0,P,j.width,j.height,0,mt,At,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ut&&xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,P,at[0].width,at[0].height,j.depth);for(let ot=0,ie=at.length;ot<ie;ot++)if(K=at[ot],M.format!==Wn)if(mt!==null)if(ut){if(vt)if(M.layerUpdates.size>0){let Dt=ku(K.width,K.height,M.format,M.type);for(let yt of M.layerUpdates){let se=K.data.subarray(yt*Dt/K.data.BYTES_PER_ELEMENT,(yt+1)*Dt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,yt,K.width,K.height,1,mt,se)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,j.depth,mt,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,P,K.width,K.height,j.depth,0,K.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,j.depth,mt,At,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,P,K.width,K.height,j.depth,0,mt,At,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ut&&xt&&e.texStorage2D(n.TEXTURE_2D,qt,P,at[0].width,at[0].height);for(let ot=0,ie=at.length;ot<ie;ot++)K=at[ot],M.format!==Wn?mt!==null?ut?vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,K.width,K.height,mt,K.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,P,K.width,K.height,0,K.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?vt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,K.width,K.height,mt,At,K.data):e.texImage2D(n.TEXTURE_2D,ot,P,K.width,K.height,0,mt,At,K.data)}else if(M.isDataArrayTexture)if(ut){if(xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,P,j.width,j.height,j.depth),vt)if(M.layerUpdates.size>0){let ot=ku(j.width,j.height,M.format,M.type);for(let ie of M.layerUpdates){let Dt=j.data.subarray(ie*ot/j.data.BYTES_PER_ELEMENT,(ie+1)*ot/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,j.width,j.height,1,mt,At,Dt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,mt,At,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,j.width,j.height,j.depth,0,mt,At,j.data);else if(M.isData3DTexture)ut?(xt&&e.texStorage3D(n.TEXTURE_3D,qt,P,j.width,j.height,j.depth),vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,mt,At,j.data)):e.texImage3D(n.TEXTURE_3D,0,P,j.width,j.height,j.depth,0,mt,At,j.data);else if(M.isFramebufferTexture){if(xt)if(ut)e.texStorage2D(n.TEXTURE_2D,qt,P,j.width,j.height);else{let ot=j.width,ie=j.height;for(let Dt=0;Dt<qt;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,P,ot,ie,0,mt,At,null),ot>>=1,ie>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ot=n.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ot){ot.appendChild(j),d.add(M),ot.onpaint=se=>{let Ve=se.changedElements;for(let jn of d)Ve.includes(jn.image)&&(jn.needsUpdate=!0)},ot.requestPaint();return}let ie;try{ie=ot.getElementImageDefaultSize(j)}catch(se){if(se.name!=="InvalidStateError")throw se;ot.requestPaint();return}let Dt=Math.ceil(ie.width),yt=Math.ceil(ie.height);if(Dt===0||yt===0)return;(xt||R.__width!==Dt||R.__height!==yt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Dt,yt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Dt,R.__height=yt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:Dt,height:yt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(at.length>0){if(ut&&xt){let ot=Gt(at[0]);e.texStorage2D(n.TEXTURE_2D,qt,P,ot.width,ot.height)}for(let ot=0,ie=at.length;ot<ie;ot++)K=at[ot],ut?vt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,mt,At,K):e.texImage2D(n.TEXTURE_2D,ot,P,mt,At,K);M.generateMipmaps=!1}else if(ut){if(xt){let ot=Gt(j);e.texStorage2D(n.TEXTURE_2D,qt,P,ot.width,ot.height)}vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,At,j)}else e.texImage2D(n.TEXTURE_2D,0,P,mt,At,j);b(M)&&M.mipmapsAutoUpdate===!0&&y(st),pt.__version=ft.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function cn(R,M,H){if(M.image.length!==6)return;let st=_e(R,M),et=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);let ft=i.get(et);if(et.version!==ft.__version||st===!0){e.activeTexture(n.TEXTURE0+H);let pt=he.getPrimaries(he.workingColorSpace),Q=M.colorSpace===Fi?null:he.getPrimaries(M.colorSpace),j=M.colorSpace===Fi||pt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let mt=M.isCompressedTexture||M.image[0].isCompressedTexture,At=M.image[0]&&M.image[0].isDataTexture,P=[];for(let yt=0;yt<6;yt++)!mt&&!At?P[yt]=v(M.image[yt],!0,s.maxCubemapSize):P[yt]=At?M.image[yt].image:M.image[yt],P[yt]=zt(M,P[yt]);let K=P[0],at=r.convert(M.format,M.colorSpace),ut=r.convert(M.type),xt=E(M.internalFormat,at,ut,M.normalized,M.colorSpace),vt=M.isVideoTexture!==!0,qt=ft.__version===void 0||st===!0,ot=et.dataReady,ie=T(M,K);ae(n.TEXTURE_CUBE_MAP,M);let Dt;if(M.isDepthTexture){if(xt=_(M.format===xi,M.type),qt)if(vt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,xt,K.width,K.height);else for(let yt=0;yt<6;yt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,xt,K.width,K.height,0,at,ut,null)}else if(mt){vt&&qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ie,xt,K.width,K.height);for(let yt=0;yt<6;yt++){Dt=P[yt].mipmaps;for(let se=0;se<Dt.length;se++){let Ve=Dt[se];M.format!==Wn?at!==null?vt?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,se,0,0,Ve.width,Ve.height,at,Ve.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,se,xt,Ve.width,Ve.height,0,Ve.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,se,0,0,Ve.width,Ve.height,at,ut,Ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,se,xt,Ve.width,Ve.height,0,at,ut,Ve.data)}}}else{if(Dt=M.mipmaps,vt&&qt){Dt.length>0&&ie++;let yt=Gt(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ie,xt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(At){vt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,P[yt].width,P[yt].height,at,ut,P[yt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,xt,P[yt].width,P[yt].height,0,at,ut,P[yt].data);for(let se=0;se<Dt.length;se++){let jn=Dt[se].image[yt].image;vt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,se+1,0,0,jn.width,jn.height,at,ut,jn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,se+1,xt,jn.width,jn.height,0,at,ut,jn.data)}}else{vt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,at,ut,P[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,xt,at,ut,P[yt]);for(let se=0;se<Dt.length;se++){let Ve=Dt[se];vt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,se+1,0,0,at,ut,Ve.image[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,se+1,xt,at,ut,Ve.image[yt])}}}b(M)&&M.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ft.__version=et.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function de(R,M,H,st,et,ft){let pt=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),j=E(H.internalFormat,pt,Q,H.normalized,H.colorSpace),mt=i.get(M),At=i.get(H);if(At.__renderTarget=M,!mt.__hasExternalTextures){let P=Math.max(1,M.width>>ft),K=Math.max(1,M.height>>ft);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,ft,j,P,K,M.depth,0,pt,Q,null):e.texImage2D(et,ft,j,P,K,0,pt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),it(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,et,At.__webglTexture,0,ee(M)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,et,At.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function nn(R,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let st=M.depthTexture,et=st&&st.isDepthTexture?st.type:null,ft=_(M.stencilBuffer,et),pt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;it(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ee(M),ft,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ee(M),ft,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ft,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,R)}else{let st=M.textures;for(let et=0;et<st.length;et++){let ft=st[et],pt=r.convert(ft.format,ft.colorSpace),Q=r.convert(ft.type),j=E(ft.internalFormat,pt,Q,ft.normalized,ft.colorSpace);it(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ee(M),j,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ee(M),j,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,j,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(R,M,H){let st=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(M.depthTexture);et.__renderTarget=M;let ft=st?M.depthTexture.image[0]:M.depthTexture.image;(!et.__webglTexture||ft.width!==M.width||ft.height!==M.height)&&(ft.width=M.width,ft.height=M.height,M.depthTexture.needsUpdate=!0),st?ht(M.depthTexture,0):nt(M.depthTexture,0);let pt=et.__webglTexture,Q=ee(M),j=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,mt=M.depthTexture.format===xi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===gi)it(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,j,pt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,mt,j,pt,0);else if(M.depthTexture.format===xi)it(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,j,pt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,mt,j,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(R){let M=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let st=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),st){let et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=st}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let st=0;st<6;st++)He(M.__webglFramebuffer[st],R,st);else R.texture.mipmaps.length>0?He(M.__webglFramebuffer[0],R,0):He(M.__webglFramebuffer,R,0);else if(H){M.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[st]),M.__webglDepthbuffer[st]===void 0)M.__webglDepthbuffer[st]=n.createRenderbuffer(),nn(M.__webglDepthbuffer[st],R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=M.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ft)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),nn(M.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(R,M,H){let st=i.get(R);M!==void 0&&de(st.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&hn(R)}function Ot(R){let M=R.texture,H=i.get(R),st=i.get(M);R.addEventListener("dispose",D),L(R);let et=R.textures,ft=R.isWebGLCubeRenderTarget===!0,pt=et.length>1;if(pt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=M.version,a.memory.textures++),ft){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let j=0;j<M.mipmaps.length;j++)H.__webglFramebuffer[Q][j]=n.createFramebuffer()}else H.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)H.__webglFramebuffer[Q]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(pt)for(let Q=0,j=et.length;Q<j;Q++){let mt=i.get(et[Q]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&it(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){let j=et[Q];H.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let mt=r.convert(j.format,j.colorSpace),At=r.convert(j.type),P=E(j.internalFormat,mt,At,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),K=ee(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,P,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),nn(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),ae(n.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)de(H.__webglFramebuffer[Q][j],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else de(H.__webglFramebuffer[Q],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);b(M)?y(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let Q=0,j=et.length;Q<j;Q++){let mt=et[Q],At=i.get(mt),P=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,At.__webglTexture),ae(P,mt),de(H.__webglFramebuffer,R,mt,n.COLOR_ATTACHMENT0+Q,P,0),b(mt)&&y(P)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,st.__webglTexture),ae(Q,M),M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)de(H.__webglFramebuffer[j],R,M,n.COLOR_ATTACHMENT0,Q,j);else de(H.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,Q,0);b(M)?y(Q):M.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&hn(R)}function I(R){let M=R.textures;for(let H=0,st=M.length;H<st;H++){let et=M[H];if(b(et)&&et.mipmapsAutoUpdate===!0){let ft=A(R),pt=i.get(et).__webglTexture;e.bindTexture(ft,pt),y(ft),e.unbindTexture()}}}let Xt=[];function Ft(R){if(R.samples>0){if(it(R)===!1){let M=R.textures,H=R.width,st=R.height,et=n.COLOR_BUFFER_BIT,ft=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=i.get(R),Q=M.length>1;if(Q)for(let mt=0;mt<M.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let mt=0;mt<M.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pt.__webglColorRenderbuffer[mt]);let At=i.get(M[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,At,0)}n.blitFramebuffer(0,0,H,st,0,0,H,st,et,n.NEAREST),l===!0&&(Xt.length=0,Xt.push(n.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Xt.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let mt=0;mt<M.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,pt.__webglColorRenderbuffer[mt]);let At=i.get(M[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,At,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ee(R){return Math.min(s.maxSamples,R.samples)}function it(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function fe(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function zt(R,M){let H=R.colorSpace,st=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==fa&&H!==Fi&&(he.getTransfer(H)===xe?(st!==Wn||et!==Dn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",H)),M}function Gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ct,this.resetTextureUnits=G,this.getTextureUnits=Z,this.setTextureUnits=tt,this.setTexture2D=nt,this.setTexture2DArray=lt,this.setTexture3D=St,this.setTextureCube=ht,this.rebindTextures=Et,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=de,this.useMultisampledRTT=it,this.dispose=q}function bb(n,t){function e(i,s=Fi){let r,a=he.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===Wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$l)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Mu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vu)return n.BYTE;if(i===yu)return n.SHORT;if(i===Dr)return n.UNSIGNED_SHORT;if(i===Gl)return n.INT;if(i===ri)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===Rn)return n.HALF_FLOAT;if(i===Su)return n.ALPHA;if(i===wu)return n.RGB;if(i===Wn)return n.RGBA;if(i===gi)return n.DEPTH_COMPONENT;if(i===xi)return n.DEPTH_STENCIL;if(i===Eu)return n.RED;if(i===Xl)return n.RED_INTEGER;if(i===as)return n.RG;if(i===ql)return n.RG_INTEGER;if(i===Yl)return n.RGBA_INTEGER;if(i===Ja||i===ja||i===Ka||i===Qa)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zl||i===Jl||i===jl||i===Kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ql||i===tc||i===ec||i===nc||i===ic||i===to||i===sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ql||i===tc)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ec)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===nc)return r.COMPRESSED_R11_EAC;if(i===ic)return r.COMPRESSED_SIGNED_R11_EAC;if(i===to)return r.COMPRESSED_RG11_EAC;if(i===sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===_c||i===xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_c)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vc||i===yc||i===bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===vc)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mc||i===Sc||i===eo||i===wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ta(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ln({vertexShader:Mb,fragmentShader:Sb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new Ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends si{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new td,m={},v=e.getContextAttributes(),b=null,y=null,A=[],E=[],_=new dt,T=null,L=null,C=new bn;C.viewport=new Me;let O=new bn;O.viewport=new Me;let D=[C,O],U=new zl,z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=A[$];return nt===void 0&&(nt=new yr,A[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=A[$];return nt===void 0&&(nt=new yr,A[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=A[$];return nt===void 0&&(nt=new yr,A[$]=nt),nt.getHandSpace()};function J($){let nt=E.indexOf($.inputSource);if(nt===-1)return;let lt=A[nt];lt!==void 0&&(lt.update($.inputSource,$.frame,c||a),lt.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",B);for(let $=0;$<A.length;$++){let nt=E[$];nt!==null&&(E[$]=null,A[$].disconnect(nt))}z=null,q=null,p.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(b),f=null,u=null,d=null,s=null,y=null,ct.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),L!==null){let $=L.camera;$.fov=L.fov,$.zoom=L.zoom,$.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",V),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,St=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=v.stencil?xi:gi,St=v.stencil?Ls:ri);let Tt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Tt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new wn(u.textureWidth,u.textureHeight,{format:Wn,type:Dn,depthTexture:new Ni(u.textureWidth,u.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let lt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new wn(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ct.setContext(s),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B($){for(let nt=0;nt<$.removed.length;nt++){let lt=$.removed[nt],St=E.indexOf(lt);St>=0&&(E[St]=null,A[St].disconnect(lt))}for(let nt=0;nt<$.added.length;nt++){let lt=$.added[nt],St=E.indexOf(lt);if(St===-1){for(let Tt=0;Tt<A.length;Tt++)if(Tt>=E.length){E.push(lt),St=Tt;break}else if(E[Tt]===null){E[Tt]=lt,St=Tt;break}if(St===-1)break}let ht=A[St];ht&&ht.connect(lt)}}function k($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let nt=$.near,lt=$.far;p.texture!==null&&(p.depthNear>0&&(nt=p.depthNear),p.depthFar>0&&(lt=p.depthFar)),U.near=O.near=C.near=nt,U.far=O.far=C.far=lt,(z!==U.near||q!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,q=U.far),U.layers.mask=$.layers.mask|6,C.layers.mask=U.layers.mask&-5,O.layers.mask=U.layers.mask&-3;let St=$.parent,ht=U.cameras;k(U,St);for(let Tt=0;Tt<ht.length;Tt++)k(ht[Tt],St);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&$.isPerspectiveCamera&&(L={camera:$,fov:$.fov,zoom:$.zoom}),G($,U,St)};function G($,nt,lt){lt===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(lt.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=xr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function($){return m[$]};let Z=null;function tt($,nt){if(h=nt.getViewerPose(c||a),g=nt,h!==null){let lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let St=!1;lt.length!==U.cameras.length&&(U.cameras.length=0,St=!0);for(let Pt=0;Pt<lt.length;Pt++){let ae=lt[Pt],_e=null;if(f!==null)_e=f.getViewport(ae);else{let De=d.getViewSubImage(u,ae);_e=De.viewport,Pt===0&&(t.setRenderTargetTextures(y,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(y))}let Zt=D[Pt];Zt===void 0&&(Zt=new bn,Zt.layers.enable(Pt),Zt.viewport=new Me,D[Pt]=Zt),Zt.matrix.fromArray(ae.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(ae.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(_e.x,_e.y,_e.width,_e.height),Pt===0&&(U.matrix.copy(Zt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),St===!0&&U.cameras.push(Zt)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Pt=d.getDepthInformation(lt[0]);Pt&&Pt.isValid&&Pt.texture&&p.init(Pt,s.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Pt=0;Pt<lt.length;Pt++){let ae=lt[Pt].camera;if(ae){let _e=m[ae];_e||(_e=new Ta,m[ae]=_e);let Zt=d.getCameraImage(ae);_e.sourceTexture=Zt}}}}for(let lt=0;lt<A.length;lt++){let St=E[lt],ht=A[lt];St!==null&&ht!==void 0&&ht.update(St,nt,c||a)}Z&&Z($,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),g=null}let ct=new Hp;ct.setAnimationLoop(tt),this.setAnimationLoop=function($){Z=$},this.dispose=function(){}}},wb=new be,jp=new Jt;jp.set(-1,0,0,0,1,0,0,0,1);function Eb(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Fu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,b,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Tn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Tn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),b=v.envMap,y=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(wb.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(jp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=b*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Tb(n,t,e,i){let s={},r={};function a(v,b){let y=b.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,b){let y=s[v.id];y===void 0&&(g(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",p));let A=b.program;i.updateUBOMapping(v,A);let E=t.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let b=n.createBuffer(),y=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,A),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],y=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,_=y.length;E<_;E++){let T=y[E];if(Array.isArray(T))for(let L=0,C=T.length;L<C;L++)h(T[L],E,L,A);else h(T,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,b,y,A){if(u(v,b,y,A)===!0){let E=v.__offset,_=v.value;if(Array.isArray(_)){let T=0;for(let L=0;L<_.length;L++){let C=_[L],O=x(C,!0);d(C,v.__data,T),T+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function d(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function u(v,b,y,A){let E=v.value,_=b+"_"+y;if(Array.isArray(E)){A[_]===void 0&&(A[_]=[]);let T=A[_],L=!1;for(let C=0;C<E.length;C++)f(E[C],T,C)===!0&&(L=!0);return L}return f(E,A,_)}function f(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let A=b[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){let b=v.uniforms,y=0,A=16;for(let _=0,T=b.length;_<T;_++){let L=Array.isArray(b[_])?b[_]:[b[_]];for(let C=0,O=L.length;C<O;C++){let D=L[C],U=Array.isArray(D.value)?D.value:[D.value],z=Array.isArray(b[_])||Array.isArray(D.value),q=y;for(let V=0,B=U.length;V<B;V++){let k=U[V],G=x(k,z),Z=y%A,tt=Z%G.boundary,ct=Z+tt;y+=tt,ct!==0&&A-ct<G.storage&&(y+=A-ct),V===0&&(q=y),y+=G.storage}let J=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new J((y-q)/Float32Array.BYTES_PER_ELEMENT),D.__offset=q}}let E=y%A;return E>0&&(y+=A-E),v.__size=y,v.__cache={},this}function x(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let b=v.target;b.removeEventListener("dispose",p),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Ab=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function Rb(){return vi===null&&(vi=new ws(Ab,16,16,as,Rn),vi.name="DFG_LUT",vi.minFilter=an,vi.magFilter=an,vi.wrapS=pi,vi.wrapT=pi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Dc=class{constructor(t={}){let{canvas:e=lp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Dn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=f,p=new Set([Yl,ql,Xl]),m=new Set([Dn,ri,Dr,Ls,Wl,$l]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,_=[],T=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,D=null,U=null,z=null,q=null;this._outputColorSpace=vn;let J=0,V=0,B=null,k=-1,G=null,Z=new Me,tt=new Me,ct=null,$=new Vt(0),nt=0,lt=e.width,St=e.height,ht=1,Tt=null,ye=null,Pt=new Me(0,0,lt,St),ae=new Me(0,0,lt,St),_e=!1,Zt=new ji,De=new vl,we=!1,cn=!1,de=new be,nn=new F,He=new Me,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function Ot(){return B===null?ht:1}let I=i;function Xt(S,N){return e.getContext(S,N)}let Ft,ee,it,fe,zt,Gt,R,M,H,st,et,ft,pt,Q,j,mt,At,P,K,at,ut,xt,vt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),I===null){let N="webgl2";if(I=Xt(N,S),I===null)throw Xt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(S){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Wt("WebGLRenderer: "+S.message),S}function qt(){Ft=new kv(I),Ft.init(),ut=new bb(I,Ft),ee=new Rv(I,Ft,t,ut),it=new vb(I,Ft),ee.reversedDepthBuffer&&u&&it.buffers.depth.setReversed(!0),U=I.createFramebuffer(),z=I.createFramebuffer(),q=I.createFramebuffer(),fe=new Vv(I),zt=new rb,Gt=new yb(I,Ft,it,zt,ee,ut,fe),R=new Bv(C),M=new H0(I),xt=new Tv(I,M),H=new zv(I,M,fe,xt),st=new Wv(I,H,M,xt,fe),P=new Gv(I,ee,Gt),j=new Cv(zt),et=new sb(C,R,Ft,ee,xt,j),ft=new Eb(C,zt),pt=new ob,Q=new fb(Ft),At=new Ev(C,R,it,st,g,l),mt=new xb(C,st,ee),vt=new Tb(I,fe,ee,it),K=new Av(I,Ft,fe),at=new Hv(I,Ft,fe),fe.programs=et.programs,C.capabilities=ee,C.extensions=Ft,C.properties=zt,C.renderLists=pt,C.shadowMap=mt,C.state=it,C.info=fe}x!==Dn&&(L=new Xv(x,e.width,e.height,o,s,r));let ot=new ed(C,I);this.xr=ot,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let S=Ft.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ft.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(S){S===void 0||S===ht||(ht=S,this.setSize(lt,St,!1))},this.getSize=function(S){return S.set(lt,St)},this.setSize=function(S,N,Y=!0){if(ot.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=S,St=N,e.width=Math.floor(S*ht),e.height=Math.floor(N*ht),Y===!0&&(e.style.width=S+"px",e.style.height=N+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(lt*ht,St*ht).floor()},this.setDrawingBufferSize=function(S,N,Y){lt=S,St=N,ht=Y,e.width=Math.floor(S*Y),e.height=Math.floor(N*Y),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(x===Dn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Z)},this.getViewport=function(S){return S.copy(Pt)},this.setViewport=function(S,N,Y,W){S.isVector4?Pt.set(S.x,S.y,S.z,S.w):Pt.set(S,N,Y,W),it.viewport(Z.copy(Pt).multiplyScalar(Ot()).round())},this.getScissor=function(S){return S.copy(ae)},this.setScissor=function(S,N,Y,W){S.isVector4?ae.set(S.x,S.y,S.z,S.w):ae.set(S,N,Y,W),it.scissor(tt.copy(ae).multiplyScalar(Ot()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(S){it.setScissorTest(_e=S)},this.setOpaqueSort=function(S){Tt=S},this.setTransparentSort=function(S){ye=S},this.getClearColor=function(S){return S.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,Y=!0){let W=0;if(S){let X=!1;if(B!==null){let gt=B.texture.format;X=p.has(gt)}if(X){let gt=B.texture.type,Rt=m.has(gt),_t=At.getClearColor(),Mt=At.getClearAlpha(),kt=_t.r,Yt=_t.g,ce=_t.b;Rt?(v[0]=kt,v[1]=Yt,v[2]=ce,v[3]=Mt,I.clearBufferuiv(I.COLOR,0,v)):(b[0]=kt,b[1]=Yt,b[2]=ce,b[3]=Mt,I.clearBufferiv(I.COLOR,0,b))}else W|=I.COLOR_BUFFER_BIT}N&&(W|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),D=S},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),L!==null&&L.dispose(),At.dispose(),pt.dispose(),Q.dispose(),Gt.dispose(),zt.dispose(),R.dispose(),st.dispose(),H.dispose(),xt.dispose(),vt.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Pd),ot.removeEventListener("sessionend",Id),ms.stop()};function ie(S){S.preventDefault(),ga("WebGLRenderer: Context Lost."),O=!0}function Dt(){ga("WebGLRenderer: Context Restored."),O=!1;let S=fe.autoReset,N=mt.enabled,Y=mt.autoUpdate,W=mt.needsUpdate,X=mt.type;qt(),fe.autoReset=S,mt.enabled=N,mt.autoUpdate=Y,mt.needsUpdate=W,mt.type=X}function yt(S){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function se(S){let N=S.target;N.removeEventListener("dispose",se),Ve(N)}function Ve(S){jn(S),zt.remove(S)}function jn(S){let N=zt.get(S).programs;N!==void 0&&(N.forEach(function(Y){et.releaseProgram(Y)}),(S.isShaderMaterial||S.isNodeMaterial)&&et.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,Y,W,X,gt){N===null&&(N=hn);let Rt=X.isMesh&&X.matrixWorld.determinantAffine()<0,_t=sg(S,N,Y,W,X);it.setMaterial(W,Rt);let Mt=Y.index,kt=1;if(W.wireframe===!0){if(Mt=H.getWireframeAttribute(Y),Mt===void 0)return;kt=2}let Yt=Y.drawRange,ce=Y.attributes.position,It=Yt.start*kt,oe=(Yt.start+Yt.count)*kt;gt!==null&&(It=Math.max(It,gt.start*kt),oe=Math.min(oe,(gt.start+gt.count)*kt)),Mt!==null?(It=Math.max(It,0),oe=Math.min(oe,Mt.count)):ce!=null&&(It=Math.max(It,0),oe=Math.min(oe,ce.count));let Oe=oe-It;if(Oe<0||Oe===1/0)return;xt.setup(X,W,_t,Y,Mt);let Ce,Te=K;if(Mt!==null&&(Ce=M.get(Mt),Te=at,Te.setIndex(Ce)),X.isMesh)W.wireframe===!0?(it.setLineWidth(W.wireframeLinewidth*Ot()),Te.setMode(I.LINES)):Te.setMode(I.TRIANGLES);else if(X.isLine){let un=W.linewidth;un===void 0&&(un=1),it.setLineWidth(un*Ot()),X.isLineSegments?Te.setMode(I.LINES):X.isLineLoop?Te.setMode(I.LINE_LOOP):Te.setMode(I.LINE_STRIP)}else X.isPoints?Te.setMode(I.POINTS):X.isSprite&&Te.setMode(I.TRIANGLES);if(X.isBatchedMesh)if(Ft.get("WEBGL_multi_draw"))Te.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let un=X._multiDrawStarts,Ct=X._multiDrawCounts,_n=X._multiDrawCount,me=Mt?M.get(Mt).bytesPerElement:1,gs=zt.get(W).currentProgram.getUniforms();for(let dn=0;dn<_n;dn++)gs.setValue(I,"_gl_DrawID",dn),Te.render(un[dn]/me,Ct[dn])}else if(X.isInstancedMesh)Te.renderInstances(It,Oe,X.count);else if(Y.isInstancedBufferGeometry){let un=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ct=Math.min(Y.instanceCount,un);Te.renderInstances(It,Oe,Ct)}else Te.render(It,Oe)};function Cd(S,N,Y,W){D!==null&&S.isNodeMaterial&&D.setObject(W,S),we===!0&&j.setState(S,Y,!1),S.transparent===!0&&S.side===An&&S.forceSinglePass===!1?(S.side=Tn,S.needsUpdate=!0,Gr(S,N,W),S.side=ss,S.needsUpdate=!0,Gr(S,N,W),S.side=An):Gr(S,N,W)}this.compile=function(S,N,Y=null){Y===null&&(Y=S),D!==null&&D.renderStart(S,N,Y),E=Q.get(Y),E.init(N),T.push(E),Y.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),S!==Y&&S.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),cn=this.localClippingEnabled,we=j.init(this.clippingPlanes,cn),we===!0&&j.setGlobalState(this.clippingPlanes,N),D!==null&&mt.render(E.state.shadowsArray,Y,N);let W=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let gt=X.material;if(gt)if(Array.isArray(gt))for(let Rt=0;Rt<gt.length;Rt++){let _t=gt[Rt];Cd(_t,Y,N,X),W.add(_t)}else Cd(gt,Y,N,X),W.add(gt)}),E=T.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(S,N,Y=null){let W=this.compile(S,N,Y);return new Promise(X=>{function gt(){if(W.forEach(function(Rt){let Mt=zt.get(Rt).currentProgram;(Mt===void 0||Mt.isReady())&&W.delete(Rt)}),W.size===0){X(S);return}setTimeout(gt,10)}Ft.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let hh=null;function ng(S){hh&&hh(S)}function Pd(){ms.stop()}function Id(){ms.start()}let ms=new Hp;ms.setAnimationLoop(ng),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(S){hh=S,ot.setAnimationLoop(S),S===null?ms.stop():ms.start()},ot.addEventListener("sessionstart",Pd),ot.addEventListener("sessionend",Id),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;D!==null&&D.renderStart(S,N);let Y=ot.enabled===!0&&ot.isPresenting===!0,W=L!==null&&(B===null||Y)&&L.begin(C,B);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(N),N=ot.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,N,B),E=Q.get(S,T.length),E.init(N),E.state.textureUnits=Gt.getTextureUnits(),T.push(E),de.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?De.setFromArrayCamera(N):Zt.setFromProjectionMatrix(de,Yn,N.reversedDepth),cn=this.localClippingEnabled,we=j.init(this.clippingPlanes,cn),A=pt.get(S,_.length),A.init(),_.push(A),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Rt=C.xr.getDepthSensingMesh();Rt!==null&&uh(Rt,N,-1/0,C.sortObjects)}uh(S,N,0,C.sortObjects),A.finish(),D!==null&&D.updateLights(E.state.lightsArray),C.sortObjects===!0&&A.sort(Tt,ye),Et=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Et&&At.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),we===!0&&j.beginShadows();let X=E.state.shadowsArray;if(mt.render(X,S,N),we===!0&&j.endShadows(),(W&&L.hasRenderPass())===!1){let Rt=A.opaque,_t=A.transmissive;if(E.setupLights(),N.isArrayCamera){let Mt=N.cameras;if(_t.length>0)for(let kt=0,Yt=Mt.length;kt<Yt;kt++){let ce=Mt[kt];Dd(Rt,_t,S,ce)}Et&&At.render(S);for(let kt=0,Yt=Mt.length;kt<Yt;kt++){let ce=Mt[kt];Ld(A,S,ce,ce.viewport)}}else _t.length>0&&Dd(Rt,_t,S,N),Et&&At.render(S),Ld(A,S,N)}B!==null&&V===0&&(Gt.updateMultisampleRenderTarget(B),Gt.updateRenderTargetMipmap(B)),W&&L.end(C),S.isScene===!0&&S.onAfterRender(C,S,N),xt.resetDefaultState(),k=-1,G=null,T.pop(),T.length>0?(E=T[T.length-1],Gt.setTextureUnits(E.state.textureUnits),we===!0&&j.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,D!==null&&D.renderEnd()};function uh(S,N,Y,W){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let Rt=N.isArrayCamera?De:Zt;if(!S.frustumCulled||S.intersectsFrustum(Rt)){W&&He.setFromMatrixPosition(S.matrixWorld).applyMatrix4(de);let _t=st.update(S),Mt=S.material;Mt.visible&&A.push(S,_t,Mt,Y,He.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Rt=N.isArrayCamera?De:Zt;if(!S.frustumCulled||S.intersectsFrustum(Rt)){let _t=st.update(S),Mt=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),He.copy(S.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),He.copy(_t.boundingSphere.center)),He.applyMatrix4(S.matrixWorld).applyMatrix4(de)),Array.isArray(Mt)){let kt=_t.groups;for(let Yt=0,ce=kt.length;Yt<ce;Yt++){let It=kt[Yt],oe=Mt[It.materialIndex];oe&&oe.visible&&A.push(S,_t,oe,Y,He.z,It,N)}}else Mt.visible&&A.push(S,_t,Mt,Y,He.z,null,N)}}}let gt=S.children;for(let Rt=0,_t=gt.length;Rt<_t;Rt++)uh(gt[Rt],N,Y,W)}function Ld(S,N,Y,W){let{opaque:X,transmissive:gt,transparent:Rt}=S;E.setupLightsView(Y),we===!0&&j.setGlobalState(C.clippingPlanes,Y),W&&it.viewport(Z.copy(W)),X.length>0&&po(X,N,Y),gt.length>0&&po(gt,N,Y),Rt.length>0&&po(Rt,N,Y),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Dd(S,N,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let It=Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new wn(1,1,{generateMipmaps:!0,type:It?Rn:Dn,minFilter:Is,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let gt=E.state.transmissionRenderTarget[W.id],Rt=W.viewport||Z;gt.setSize(Rt.z*C.transmissionResolutionScale,Rt.w*C.transmissionResolutionScale);let _t=C.getRenderTarget(),Mt=C.getActiveCubeFace(),kt=C.getActiveMipmapLevel();C.setRenderTarget(gt),C.getClearColor($),nt=C.getClearAlpha(),nt<1&&C.setClearColor(16777215,.5),C.clear(),Et&&At.render(Y);let Yt=C.toneMapping;C.toneMapping=_i;let ce=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),we===!0&&j.setGlobalState(C.clippingPlanes,W),po(S,Y,W),Gt.updateMultisampleRenderTarget(gt),Gt.updateRenderTargetMipmap(gt),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let oe=0,Oe=N.length;oe<Oe;oe++){let Ce=N[oe],{object:Te,geometry:un,material:Ct,group:_n}=Ce;if(Ct.side===An&&Te.layers.test(W.layers)){let me=Ct.side;Ct.side=Tn,Ct.needsUpdate=!0,Nd(Te,Y,W,un,Ct,_n),Ct.side=me,Ct.needsUpdate=!0,It=!0}}It===!0&&(Gt.updateMultisampleRenderTarget(gt),Gt.updateRenderTargetMipmap(gt))}C.setRenderTarget(_t,Mt,kt),C.setClearColor($,nt),ce!==void 0&&(W.viewport=ce),C.toneMapping=Yt}function po(S,N,Y){let W=N.isScene===!0?N.overrideMaterial:null;for(let X=0,gt=S.length;X<gt;X++){let Rt=S[X],{object:_t,geometry:Mt,group:kt}=Rt,Yt=Rt.material;Yt.allowOverride===!0&&W!==null&&(Yt=W),_t.layers.test(Y.layers)&&Nd(_t,N,Y,Mt,Yt,kt)}}function Nd(S,N,Y,W,X,gt){D!==null&&X.isNodeMaterial&&D.setObject(S,X),S.onBeforeRender(C,N,Y,W,X,gt),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(C,N,Y,W,S,gt),X.transparent===!0&&X.side===An&&X.forceSinglePass===!1?(X.side=Tn,X.needsUpdate=!0,C.renderBufferDirect(Y,N,W,X,S,gt),X.side=ss,X.needsUpdate=!0,C.renderBufferDirect(Y,N,W,X,S,gt),X.side=An):C.renderBufferDirect(Y,N,W,X,S,gt),S.onAfterRender(C,N,Y,W,X,gt)}function Ud(S){let N=0;for(let Y of S)Y.texture!==null&&N++;return N}function Gr(S,N,Y){N.isScene!==!0&&(N=hn);let W=zt.get(S),X=E.state.lights,gt=E.state.shadowsArray,Rt=X.state.version,_t=et.getParameters(S,X.state,gt,N,Y,E.state.lightProbeGridArray),Mt=et.getProgramCacheKey(_t),kt=W.programs;W.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let Yt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;W.envMap=R.get(S.envMap||W.environment,Yt),W.envMapRotation=W.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,kt===void 0&&(S.addEventListener("dispose",se),kt=new Map,W.programs=kt,W.programVariants=new Map);let ce=kt.get(Mt);if(ce!==void 0){if(W.currentProgram===ce&&W.lightsStateVersion===Rt)return Od(S,_t),ce}else _t.uniforms=et.getUniforms(S),D!==null&&S.isNodeMaterial&&D.build(S,Y,_t),S.onBeforeCompile(_t,C),ce=et.acquireProgram(_t,Mt),kt.set(Mt,ce),W.uniforms=_t.uniforms;let It=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(It.clippingPlanes=j.uniform),Od(S,_t),W.needsLights=ag(S),W.lightsStateVersion=Rt,W.needsLights&&(It.ambientLightColor.value=X.state.ambient,It.sunLights.value=X.state.sun,It.sunLightShadows.value=X.state.sunShadow,It.directionalLights.value=X.state.directional,It.directionalLightShadows.value=X.state.directionalShadow,It.spotLights.value=X.state.spot,It.spotLightShadows.value=X.state.spotShadow,It.rectAreaLights.value=X.state.rectArea,It.ltc_1.value=X.state.rectAreaLTC1,It.ltc_2.value=X.state.rectAreaLTC2,It.pointLights.value=X.state.point,It.pointLightShadows.value=X.state.pointShadow,It.hemisphereLights.value=X.state.hemi,It.sunShadowMatrix.value=X.state.sunShadowMatrix,It.sunShadowCascade.value=X.state.sunShadowCascade,It.directionalShadowMatrix.value=X.state.directionalShadowMatrix,It.spotLightMatrix.value=X.state.spotLightMatrix,It.spotLightMap.value=X.state.spotLightMap,It.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Ud(E.state.lightProbeGridArray),W.currentProgram=ce,W.uniformsList=null,ce}function ig(S,N,Y,W,X){let gt=zt.get(S),Rt=gt.currentProgram.id+","+W+","+X,_t=gt.programVariants.get(Rt);return _t===void 0?(_t=Gr(S,N,Y),gt.programVariants.set(Rt,_t)):(gt.currentProgram=_t,gt.uniformsList=null,gt.outputColorSpace=W,gt.toneMapping=X),_t}function Fd(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Nr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Od(S,N){let Y=zt.get(S);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function sg(S,N,Y,W,X){N.isScene!==!0&&(N=hn),Gt.resetTextureUnits();let gt=N.fog,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,_t=B===null?C.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:he.workingColorSpace,Mt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,kt=R.get(W.envMap||Rt,Mt),Yt=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ce=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),It=!!Y.morphAttributes.position,oe=!!Y.morphAttributes.normal,Oe=!!Y.morphAttributes.color,Ce=_i;W.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ce=C.toneMapping);let Te=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,un=Te!==void 0?Te.length:0,Ct=zt.get(W),_n=E.state.lights;if(we===!0&&(cn===!0||S!==G)){let Pe=S===G&&W.id===k;j.setState(W,S,Pe)}let me=!1,gs=!1;W.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==_n.state.version||X.isBatchedMesh&&Ct.batching===!1||!X.isBatchedMesh&&Ct.batching===!0||X.isBatchedMesh&&Ct.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ct.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ct.instancing===!1||!X.isInstancedMesh&&Ct.instancing===!0||X.isSkinnedMesh&&Ct.skinning===!1||!X.isSkinnedMesh&&Ct.skinning===!0||X.isInstancedMesh&&Ct.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ct.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ct.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ct.instancingMorph===!1&&X.morphTexture!==null||Ct.envMap!==kt||W.fog===!0&&Ct.fog!==gt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==j.numPlanes||Ct.numIntersection!==j.numIntersection)||Ct.vertexAlphas!==Yt||Ct.vertexTangents!==ce||Ct.morphTargets!==It||Ct.morphNormals!==oe||Ct.morphColors!==Oe||Ct.morphTargetsCount!==un||Ct.numLightProbeGrids!==Ud(E.state.lightProbeGridArray)?me=!0:(Ct.outputColorSpace!==_t||Ct.toneMapping!==Ce)&&(gs=!0):(me=!0,Ct.__version=W.version);let dn=Ct.currentProgram;(me===!0||gs===!0)&&(dn=gs===!0?ig(W,N,X,_t,Ce):Gr(W,N,X),D&&W.isNodeMaterial&&D.onUpdateProgram(W,dn,Ct));let mo=!1,Vi=!1,_s=!1,pe=dn.getUniforms(),Ke=Ct.uniforms;if(it.useProgram(dn.program)&&(mo=!0,Vi=!0,_s=!0),W.id!==k&&(k=W.id,Vi=!0),mo||G!==S){it.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),pe.setValue(I,"projectionMatrix",S.projectionMatrix),pe.setValue(I,"viewMatrix",S.matrixWorldInverse);let $e=pe.map.cameraPosition;$e!==void 0&&$e.setValue(I,nn.setFromMatrixPosition(S.matrixWorld)),ee.logarithmicDepthBuffer&&pe.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&pe.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),G!==S&&(G=S,Vi=!0,_s=!0)}if(Ct.needsLights&&(_n.state.sunShadowMap.length>0&&pe.setValue(I,"sunShadowMap",_n.state.sunShadowMap,Gt),_n.state.directionalShadowMap.length>0&&pe.setValue(I,"directionalShadowMap",_n.state.directionalShadowMap,Gt),_n.state.spotShadowMap.length>0&&pe.setValue(I,"spotShadowMap",_n.state.spotShadowMap,Gt),_n.state.pointShadowMap.length>0&&pe.setValue(I,"pointShadowMap",_n.state.pointShadowMap,Gt)),X.isSkinnedMesh){pe.setOptional(I,X,"bindMatrix"),pe.setOptional(I,X,"bindMatrixInverse");let Pe=X.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),pe.setValue(I,"boneTexture",Pe.boneTexture,Gt))}X.isBatchedMesh&&(pe.setOptional(I,X,"batchingTexture"),pe.setValue(I,"batchingTexture",X._matricesTexture,Gt),pe.setOptional(I,X,"batchingIdTexture"),pe.setValue(I,"batchingIdTexture",X._indirectTexture,Gt),pe.setOptional(I,X,"batchingColorTexture"),X._colorsTexture!==null&&pe.setValue(I,"batchingColorTexture",X._colorsTexture,Gt));let Kn=Y.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&P.update(X,Y,dn),(Vi||Ct.receiveShadow!==X.receiveShadow)&&(Ct.receiveShadow=X.receiveShadow,pe.setValue(I,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&(Ke.envMapIntensity.value=N.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=Rb()),Vi){if(pe.setValue(I,"toneMappingExposure",C.toneMappingExposure),Ct.needsLights&&rg(Ke,_s),gt&&W.fog===!0&&ft.refreshFogUniforms(Ke,gt),ft.refreshMaterialUniforms(Ke,W,ht,St,E.state.transmissionRenderTarget[S.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Pe=y,$e=0;for(let ci of E.state.lightProbeGridArray)ci.texture!==null&&(Pe.textures[$e]=ci.texture,Pe.min[$e]=ci.boundingBox.min,Pe.max[$e]=ci.boundingBox.max,Pe.resolution[$e]=ci.resolution,Pe.intensity[$e]=ci.intensity,$e++);for(let ci in Pe)Pe[ci].length=$e;Ke.probesSH.value=Pe.textures,Ke.probesMin.value=Pe.min,Ke.probesMax.value=Pe.max,Ke.probesResolution.value=Pe.resolution,Ke.probesIntensity.value=Pe.intensity}Nr.upload(I,Fd(Ct),Ke,Gt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Nr.upload(I,Fd(Ct),Ke,Gt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&pe.setValue(I,"center",X.center),pe.setValue(I,"modelViewMatrix",X.modelViewMatrix),pe.setValue(I,"normalMatrix",X.normalMatrix),pe.setValue(I,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Pe=W.uniformsGroups;for(let $e=0,ci=Pe.length;$e<ci;$e++){let kd=Pe[$e];vt.update(kd,dn),vt.bind(kd,dn)}}return dn}function rg(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function ag(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(S,N,Y){let W=zt.get(S);W.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),zt.get(S.texture).__webglTexture=N,zt.get(S.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let Y=zt.get(S);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,Y=0){B=S,J=N,V=Y;let W=null,X=!1,gt=!1;if(S){let _t=zt.get(S);if(_t.__useDefaultFramebuffer!==void 0){it.bindFramebuffer(I.FRAMEBUFFER,_t.__webglFramebuffer),Z.copy(S.viewport),tt.copy(S.scissor),ct=S.scissorTest,it.viewport(Z),it.scissor(tt),it.setScissorTest(ct),k=-1;return}else if(_t.__webglFramebuffer===void 0)Gt.setupRenderTarget(S);else if(_t.__hasExternalTextures)Gt.rebindTextures(S,zt.get(S.texture).__webglTexture,zt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Yt=S.depthTexture;if(_t.__boundDepthTexture!==Yt){if(Yt!==null&&zt.has(Yt)&&(S.width!==Yt.image.width||S.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(S)}}let Mt=S.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(gt=!0);let kt=zt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(kt[N])?W=kt[N][Y]:W=kt[N],X=!0):S.samples>0&&Gt.useMultisampledRTT(S)===!1?W=zt.get(S).__webglMultisampledFramebuffer:Array.isArray(kt)?W=kt[Y]:W=kt,Z.copy(S.viewport),tt.copy(S.scissor),ct=S.scissorTest}else Z.copy(Pt).multiplyScalar(ht).round(),tt.copy(ae).multiplyScalar(ht).round(),ct=_e;if(Y!==0&&(W=U),it.bindFramebuffer(I.FRAMEBUFFER,W)&&it.drawBuffers(S,W),it.viewport(Z),it.scissor(tt),it.setScissorTest(ct),X){let _t=zt.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,_t.__webglTexture,Y)}else if(gt){let _t=N;for(let Mt=0;Mt<S.textures.length;Mt++){let kt=zt.get(S.textures[Mt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Mt,kt.__webglTexture,Y,_t)}}else if(S!==null&&Y!==0){let _t=zt.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_t.__webglTexture,Y)}k=-1};function Bd(S){let N=zt.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=ee.textureFormatReadable(S.format),N.__typeReadable=ee.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,Y,W,X,gt,Rt,_t=0){if(!(S&&S.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=zt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Rt!==void 0&&(Mt=Mt[Rt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let kt=it.getBoundFramebuffer(I.READ_FRAMEBUFFER);it.bindFramebuffer(I.READ_FRAMEBUFFER,Mt);try{let Yt=S.textures[_t],ce=Yt.format,It=Yt.type;S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+_t);let oe=Bd(Yt);if(oe.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-W&&Y>=0&&Y<=S.height-X&&I.readPixels(N,Y,W,X,ut.convert(ce),ut.convert(It),gt)}finally{it.bindFramebuffer(I.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(S,N,Y,W,X,gt,Rt,_t=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=zt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Rt!==void 0&&(Mt=Mt[Rt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(N>=0&&N<=S.width-W&&Y>=0&&Y<=S.height-X){let kt=it.getBoundFramebuffer(I.READ_FRAMEBUFFER);it.bindFramebuffer(I.READ_FRAMEBUFFER,Mt);let Yt=S.textures[_t],ce=Yt.format,It=Yt.type;S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+_t);let oe=Bd(Yt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Oe),I.bufferData(I.PIXEL_PACK_BUFFER,gt.byteLength,I.STREAM_READ),I.readPixels(N,Y,W,X,ut.convert(ce),ut.convert(It),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),it.bindFramebuffer(I.READ_FRAMEBUFFER,kt);let Ce=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await hp(I,Ce,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Oe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,gt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Oe),I.deleteSync(Ce),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(S.image.width*W),gt=Math.floor(S.image.height*W),Rt=N!==null?N.x:0,_t=N!==null?N.y:0;Gt.setTexture2D(S,0),it.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,Rt,_t,X,gt),it.unbindTexture()},this.copyTextureToTexture=function(S,N,Y=null,W=null,X=0,gt=0){let Rt,_t,Mt,kt,Yt,ce,It,oe,Oe,Ce=S.isCompressedTexture?S.mipmaps[gt]:S.image;if(Y!==null)Rt=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,Mt=Y.isBox3?Y.max.z-Y.min.z:1,kt=Y.min.x,Yt=Y.min.y,ce=Y.isBox3?Y.min.z:0;else{let pe=Math.pow(2,-X);Rt=Math.floor(S.width*pe),_t=Math.floor(S.height*pe),S.isDataArrayTexture?Mt=Ce.depth:S.isData3DTexture?Mt=Math.floor(Ce.depth*pe):Mt=1,kt=0,Yt=0,ce=0}W!==null?(It=W.x,oe=W.y,Oe=W.z):(It=0,oe=0,Oe=0);let Te=ut.convert(N.format),un=ut.convert(N.type),Ct;N.isData3DTexture?(Gt.setTexture3D(N,0),Ct=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Gt.setTexture2DArray(N,0),Ct=I.TEXTURE_2D_ARRAY):(Gt.setTexture2D(N,0),Ct=I.TEXTURE_2D),it.activeTexture(I.TEXTURE0),it.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),it.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),it.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let _n=it.getParameter(I.UNPACK_ROW_LENGTH),me=it.getParameter(I.UNPACK_IMAGE_HEIGHT),gs=it.getParameter(I.UNPACK_SKIP_PIXELS),dn=it.getParameter(I.UNPACK_SKIP_ROWS),mo=it.getParameter(I.UNPACK_SKIP_IMAGES);it.pixelStorei(I.UNPACK_ROW_LENGTH,Ce.width),it.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ce.height),it.pixelStorei(I.UNPACK_SKIP_PIXELS,kt),it.pixelStorei(I.UNPACK_SKIP_ROWS,Yt),it.pixelStorei(I.UNPACK_SKIP_IMAGES,ce);let Vi=S.isDataArrayTexture||S.isData3DTexture,_s=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let pe=zt.get(S),Ke=zt.get(N),Kn=zt.get(pe.__renderTarget),Pe=zt.get(Ke.__renderTarget);it.bindFramebuffer(I.READ_FRAMEBUFFER,Kn.__webglFramebuffer),it.bindFramebuffer(I.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let $e=0;$e<Mt;$e++)Vi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zt.get(S).__webglTexture,X,ce+$e),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zt.get(N).__webglTexture,gt,Oe+$e)),I.blitFramebuffer(kt,Yt,kt+Rt,Yt+_t,It,oe,It+Rt,oe+_t,I.DEPTH_BUFFER_BIT,I.NEAREST);it.bindFramebuffer(I.READ_FRAMEBUFFER,null),it.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||zt.has(S)){let pe=zt.get(S),Ke=zt.get(N);it.bindFramebuffer(I.READ_FRAMEBUFFER,z),it.bindFramebuffer(I.DRAW_FRAMEBUFFER,q);for(let Kn=0;Kn<Mt;Kn++)Vi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pe.__webglTexture,X,ce+Kn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pe.__webglTexture,X),_s?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ke.__webglTexture,gt,Oe+Kn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ke.__webglTexture,gt),X!==0?I.blitFramebuffer(kt,Yt,kt+Rt,Yt+_t,It,oe,It+Rt,oe+_t,I.COLOR_BUFFER_BIT,I.NEAREST):_s?I.copyTexSubImage3D(Ct,gt,It,oe,Oe+Kn,kt,Yt,Rt,_t):I.copyTexSubImage2D(Ct,gt,It,oe,kt,Yt,Rt,_t);it.bindFramebuffer(I.READ_FRAMEBUFFER,null),it.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else _s?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(Ct,gt,It,oe,Oe,Rt,_t,Mt,Te,un,Ce.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Ct,gt,It,oe,Oe,Ce.width,Ce.height,Mt,Te,Ce.data):I.texSubImage3D(Ct,gt,It,oe,Oe,Rt,_t,Mt,Te,un,Ce):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,gt,It,oe,Rt,_t,Te,un,Ce.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,gt,It,oe,Ce.width,Ce.height,Te,Ce.data):I.texSubImage2D(I.TEXTURE_2D,gt,It,oe,Rt,_t,Te,un,Ce);it.pixelStorei(I.UNPACK_ROW_LENGTH,_n),it.pixelStorei(I.UNPACK_IMAGE_HEIGHT,me),it.pixelStorei(I.UNPACK_SKIP_PIXELS,gs),it.pixelStorei(I.UNPACK_SKIP_ROWS,dn),it.pixelStorei(I.UNPACK_SKIP_IMAGES,mo),gt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&I.generateMipmap(Ct),it.unbindTexture()},this.initRenderTarget=function(S){zt.get(S).__webglFramebuffer===void 0&&Gt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Gt.setTextureCube(S,0):S.isData3DTexture?Gt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Gt.setTexture2DArray(S,0):Gt.setTexture2D(S,0),it.unbindTexture()},this.resetState=function(){J=0,V=0,B=null,it.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Kp={type:"change"},id={type:"start"},tm={type:"end"},Fc=new wr,Qp=new yn,Pb=Math.cos(70*Nu.DEG2RAD),Ze=new F,Nn=2*Math.PI,ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nd=1e-6,Oc=class extends Ga{constructor(t,e=null){super(t,e),this.state=ge.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ns.ROTATE,MIDDLE:ns.DOLLY,RIGHT:ns.PAN},this.touches={ONE:is.ROTATE,TWO:is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new kn,this._lastTargetPosition=new F,this._quat=new kn().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Pr,this._sphericalDelta=new Pr,this._scale=1,this._panOffset=new F,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new F,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Lb.bind(this),this._onPointerDown=Ib.bind(this),this._onPointerUp=Db.bind(this),this._onContextMenu=zb.bind(this),this._onMouseWheel=Fb.bind(this),this._onKeyDown=Ob.bind(this),this._onTouchStart=Bb.bind(this),this._onTouchMove=kb.bind(this),this._onMouseDown=Nb.bind(this),this._onMouseMove=Ub.bind(this),this._interceptControlDown=Hb.bind(this),this._interceptControlUp=Vb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ge.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Kp),this.update(),this.state=ge.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ze.copy(e).sub(this.target),Ze.applyQuaternion(this._quat),this._spherical.setFromVector3(Ze),this.autoRotate&&this.state===ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Nn:i>Math.PI&&(i-=Nn),s<-Math.PI?s+=Nn:s>Math.PI&&(s-=Nn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ze.setFromSpherical(this._spherical),Ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ze.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Fc.origin.copy(this.object.position),Fc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fc.direction))<Pb?this.object.lookAt(this.target):(Qp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fc.intersectPlane(Qp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>nd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nd||this._lastTargetPosition.distanceToSquared(this.target)>nd?(this.dispatchEvent(Kp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Nn/60*this.autoRotateSpeed*t:Nn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ze.setFromMatrixColumn(e,0),Ze.multiplyScalar(-t),this._panOffset.add(Ze)}_panUp(t,e){this.screenSpacePanning===!0?Ze.setFromMatrixColumn(e,1):(Ze.setFromMatrixColumn(e,0),Ze.crossVectors(this.object.up,Ze)),Ze.multiplyScalar(t),this._panOffset.add(Ze)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ze.copy(s).sub(this.target);let r=Ze.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Ib(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Lb(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Db(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(tm),this.state=ge.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Nb(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ge.DOLLY;break;case ns.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}break;case ns.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(id)}function Ub(n){switch(this.state){case ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Fb(n){this.enabled===!1||this.enableZoom===!1||this.state!==ge.NONE||(n.preventDefault(),this.dispatchEvent(id),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(tm))}function Ob(n){this.enabled!==!1&&this._handleKeyDown(n)}function Bb(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case is.ROTATE:if(this.enableRotate===!1){this.state=ge.NONE;break}this._handleTouchStartRotate(n),this.state=ge.TOUCH_ROTATE;break;case is.PAN:if(this.enablePan===!1){this.state=ge.NONE;break}this._handleTouchStartPan(n),this.state=ge.TOUCH_PAN;break;default:this.state=ge.NONE}break;case 2:switch(this.touches.TWO){case is.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ge.TOUCH_DOLLY_PAN;break;case is.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ge.TOUCH_DOLLY_ROTATE;break;default:this.state=ge.NONE}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(id)}function kb(n){switch(this._trackPointer(n),this.state){case ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ge.NONE}}function zb(n){this.enabled!==!1&&n.preventDefault()}function Hb(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Vb(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ao=class n extends Be{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,s=e.color!==void 0?new Vt(e.color):new Vt(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||n.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new yn,d=new F,u=new F,f=new F,g=new be,x=new F(0,0,-1),p=new Me,m=new F,v=new F,b=new Me,y=new be,A=new wn(r,a,{samples:c,type:Rn}),E=new Ln({name:l.name!==void 0?l.name:"unspecified",uniforms:Ac.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=A.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=y,this.material=E,this.onBeforeRender=function(_,T,L){let C=this.getReflectionCamera(L);if(u.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(L.matrixWorld),g.extractRotation(i.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),m.subVectors(u,f),m.dot(d)>0===!0&&this.forceUpdate===!1)return;m.reflect(d).negate(),m.add(u),g.extractRotation(L.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),v.subVectors(u,x),v.reflect(d).negate(),v.add(u),C.position.copy(m),C.up.set(0,1,0),C.up.applyMatrix4(g),C.up.reflect(d),C.lookAt(v),C.far=L.far,C.updateMatrixWorld(),C.projectionMatrix.copy(L.projectionMatrix),C.projectionMatrix.elements[8]*=-1,C.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(C.projectionMatrix),y.multiply(C.matrixWorldInverse),y.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(d,u),h.applyMatrix4(C.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let D=C.projectionMatrix;C.isOrthographicCamera?(b.x=(Math.sign(p.x)+D.elements[8])/D.elements[0],b.y=(Math.sign(p.y)+D.elements[9])/D.elements[5],b.z=-L.far,b.w=1):(b.x=(Math.sign(p.x)+D.elements[8])/D.elements[0],b.y=(Math.sign(p.y)+D.elements[9])/D.elements[5],b.z=-1,b.w=(1+D.elements[10])/D.elements[14]),p.multiplyScalar(2/p.dot(b)),D.elements[2]=p.x,D.elements[6]=p.y,C.isOrthographicCamera?(D.elements[10]=p.z-o,D.elements[14]=p.w-1):(D.elements[10]=p.z+1-o,D.elements[14]=p.w),i.visible=!1;let U=_.getRenderTarget(),z=_.xr.enabled,q=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(A),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(T,C),_.xr.enabled=z,_.shadowMap.autoUpdate=q,_.setRenderTarget(U);let J=L.viewport;J!==void 0&&_.state.viewport(J),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=()=>{super.dispose(),A.dispose(),i.material.dispose()},this.getReflectionCamera=function(_){let T=this._reflectionCameras.get(_);return T===void 0&&(T=_.clone(),this._reflectionCameras.set(_,T)),T}}};ao.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Lt=.01,em=[1,.86,.68],Gb=n=>{let t=new Vt(n);return[t.r,t.g,t.b]},Wb="varying vec2 vL;varying vec2 vM;varying vec3 vW;attribute vec2 uvl;void main(){vL=uvl;vM=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",$b=`uniform sampler2D tL;uniform sampler2D tM;uniform vec3 col;varying vec2 vL;varying vec2 vM;
float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 l=texture2D(tL,vL).rgb;gl_FragColor=vec4(col*texture2D(tM,vM).rgb*l,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(rnd(gl_FragCoord.xy)-.5)/200.;}`,Xb="uniform mat4 textureMatrix;varying vec4 vR;varying vec2 vL;varying vec3 vW;attribute vec2 uvl;void main(){vL=uvl;vR=textureMatrix*vec4(position,1.);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",qb=`uniform vec3 color;uniform sampler2D tDiffuse;uniform sampler2D tL;uniform vec3 col;uniform float gloss;varying vec4 vR;varying vec2 vL;varying vec3 vW;
float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 l=texture2D(tL,vL).rgb;vec2 u=vR.xy/vR.w;vec3 r=vec3(0.);
if(gloss>.5)r=texture2D(tDiffuse,u).rgb;else{for(int i=0;i<16;i++){float a=float(i)*2.4+rnd(gl_FragCoord.xy)*6.28;float d=sqrt((float(i)+.5)/16.)*.045;r+=min(texture2D(tDiffuse,u+vec2(cos(a),sin(a))*d).rgb,vec3(3.));}r/=16.;}
vec3 V=normalize(cameraPosition-vW);float fr=pow(1.-clamp(-V.y,0.,1.),4.);float k=gloss>.5?.2+.6*fr:.07+.28*fr;
gl_FragColor=vec4(mix(col*l,r,k),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(rnd(gl_FragCoord.xy)-.5)/200.;}`,Bc,Or,nm;function Yb(){if(Bc)return;Bc=new ws(new Uint8Array([255,255,255,255]),1,1),Bc.needsUpdate=!0;let n=document.createElement("canvas");n.width=n.height=1024;let t=n.getContext("2d"),e=7,i=()=>(e=e*16807%2147483647)/2147483647,s=16,r=1024/s;for(let c=0;c<s;c++){let h=[0],d=-i()*200,u=[];for(;d<1024;){let f=210+i()*170;u.push([d,f]),d+=f}for(let[f,g]of u){let x=i(),p=208+x*26,m=`rgb(${p},${p*.86|0},${p*.68|0})`;t.fillStyle=m,t.fillRect(f,c*r,g,r);for(let v=0;v<14;v++){t.strokeStyle=`rgba(${120+i()*60|0},90,50,${.03+i()*.06})`,t.lineWidth=.6+i()*1.6;let b=c*r+i()*r;t.beginPath(),t.moveTo(f,b),t.bezierCurveTo(f+g*.3,b+i()*8-4,f+g*.6,b+i()*8-4,f+g,b+i()*4-2),t.save(),t.beginPath(),t.rect(f,c*r,g,r),t.clip(),t.beginPath(),t.moveTo(f,b),t.bezierCurveTo(f+g*.3,b+i()*8-4,f+g*.6,b+i()*8-4,f+g,b),t.stroke(),t.restore()}t.fillStyle="rgba(90,62,34,.35)",t.fillRect(f,c*r,1.6,r)}t.fillStyle="rgba(90,62,34,.35)",t.fillRect(0,c*r,1024,1.6)}Or=new Er(n),Or.wrapS=Or.wrapT=mr,Or.colorSpace=vn,Or.anisotropy=8;let a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d"),l=o.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.18,"rgba(255,255,255,.5)"),l.addColorStop(.5,"rgba(255,255,255,.12)"),l.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=l,o.fillRect(0,0,128,128),nm=new Er(a)}var Br=class{constructor(){Yb(),this.el=document.createElement("canvas"),this.el.className="gl",this.R=new Dc({canvas:this.el,antialias:!0,powerPreference:"high-performance"}),this.R.toneMapping=qa,this.S=new va,this.cam=new bn(68,1,.03,120),this.G=new ii,this.S.add(this.G),this.hemi=new ka(16777215,14209736,2.4),this.dl=new Va(16777215,.8),this.dl.position.set(2,-3,1),this.S.add(this.hemi,this.dl),this.C=new Oc(this.cam,this.el),this.C.enableDamping=!1,this.C.minDistance=.3,this.C.maxDistance=30,this.C.rotateSpeed=.6,this.C.addEventListener("change",()=>this.draw()),this.mode="day",this.off=new Set,this.view="eye",this.w=this.h=0}size(t,e,i=Math.min(window.devicePixelRatio||1,2)){t<2||e<2||t===this.w&&e===this.h&&i===this.dpr||(this.w=t,this.h=e,this.dpr=i,this.R.setPixelRatio(i),this.R.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.fov=t<e?72:58,this.cam.updateProjectionMatrix(),this.draw())}draw(){this.q||(this.q=requestAnimationFrame(()=>{this.q=0,this.w&&this.R.render(this.S,this.cam)}))}now(){this.R.render(this.S,this.cam)}clear(){this.G.traverse(t=>{t.geometry?.dispose(),t.isReflector&&t.dispose();let e=t.material;e&&!t.isSprite&&(e.uniforms?.tL?.value?.dispose(),e.dispose())}),this.G.clear()}set(t,e){let i=t.id+t.pts.join();this.r=t,this.v=e,this.build(),this.key!==i&&(this.key=i,this.preset(this.view)),this.draw()}light(t,e){this.mode=t,this.off=new Set(e||[]),this.r&&this.build(),this.draw()}preset(t){this.view=t;let e=this.r,i=Qe(e.pts),s=Gs(e.pts),r=e.h*Lt,a=s[0]*Lt,o=s[1]*Lt,l=Math.max(i.w,i.h)*Lt,c=this.C.target;if(t==="eye"){let h=null,d=-1;e.pts.forEach((x,p)=>{if(!(Si(e.pts,p)>170))for(let m of[.2,.35]){let v=[x[0]+(s[0]-x[0])*m,x[1]+(s[1]-x[1])*m];if(!Ge(e.pts,...v))continue;let b=e.windows.reduce((A,E)=>{let _=wi(e.pts,E);return A+Ee(v,_.a)},0),y=Ee(x,s)+b*.15;y>d&&(d=y,h=v);break}}),h=h||s,this.cam.position.set(h[0]*Lt,Math.min(1.45,r*.6),h[1]*Lt);let u=a-h[0]*Lt,f=o-h[1]*Lt,g=Math.hypot(u,f)||1;c.set(h[0]*Lt+u/g*1.6,Math.min(1.45,r*.6)+.42,h[1]*Lt+f/g*1.6)}else t==="top"?(this.cam.position.set(a+l*.75,r+l*.95,o+l*.95),c.set(a,r*.35,o)):t==="low"?(this.cam.position.set(a,.12,o+.02),c.set(a,r,o)):(this.cam.position.set(a+l*.35,1,o+l*1.55),c.set(a,r*.6,o));this.C.update(),this.draw()}lamps(){let{r:t,v:e}=this,i=t.h*Lt,s=[],r=this.mode==="eve",a=x=>r&&!this.off.has(x),o=0,l=(x,p,m,v,b)=>{s.push({x:x*Lt,y:p,z:m*Lt,I:v,kind:b}),o+=v*(b==="omni"?9:3.1)};if(r)for(let x of e.items){let p=Xe[x.t];if(!(!p.g||!a(p.g)))if(p.lin){let m=rn(x)/100,v=p.g==="back"?.12:.18,b=Math.max(1,Math.ceil(m/v)),y=(p.wm||9)*m/b*.075;for(let A=0;A<b;A++){let E=(A+.5)/b;l(x.x1+(x.x2-x.x1)*E,i-.01,x.y1+(x.y2-x.y1)*E,y,"lamb")}}else{let m=$i(x);if(x.t==="chand")for(let v=0;v<3;v++){let b=v*2.09;l(x.x+Math.cos(b)*15,i-.42,x.y+Math.sin(b)*15,m*.0125,"omni")}else if(x.t==="pend")l(x.x,i-.75,x.y,m*.05,"lamb"),l(x.x,i-.66,x.y,m*.006,"omni");else if(x.t==="panel")for(let v of[-1,1])for(let b of[-1,1])l(x.x+v*15,i-.02,x.y+b*15,m*.075/4,"lamb");else l(x.x,i-(x.t==="trl"?.16:.03),x.y,m*.085,"cone")}}let c=r&&e.prof==="float"&&a("back");if(c&&(o+=t.pts.reduce((x,p,m)=>x+ke(t.pts,m)*Lt,0)*2),!r)for(let x of t.windows){let p=wi(t.pts,x),m=-p.n[0],v=-p.n[1];for(let b=0;b<3;b++)for(let y=0;y<3;y++){let A=(b+.5)/3;s.push({x:(p.a[0]+(p.b[0]-p.a[0])*A+m*3)*Lt,z:(p.a[1]+(p.b[1]-p.a[1])*A+v*3)*Lt,y:(x.sill+x.h*(y+.5)/3)*Lt,I:x.w*x.h*Lt*Lt*.075,kind:"win",nx:m,nz:v})}}let h=sn(t.pts),d,u=Gb(e.color),f=(u[0]+u[1]+u[2])/3;if(r){let x=o/(h*2+12)*(.36+.2*f);d=[.018+x*.98,.016+x*.86,.0145+x*.7]}else{let x=.62+.12*f;d=[x,x*.995,x*.985]}let g=1;if(r){let x=o/(h*2+12);g=x>0?Math.max(.4,Math.min(1.75,Math.pow(.5/x,x>.5?.72:.6))):1}return{L:s,amb:d,fl:c,ex:g,eve:r,concave:t.pts.some((x,p)=>Si(t.pts,p)>181)}}E(t,e,i,s,r,a,o){let l=0,c,h;for(let d of t.L){let u=d.x-e,f=d.y-i,g=d.z-s;c=u*u+f*f+g*g;let x=Math.sqrt(c);if(h=(u*r+f*a+g*o)/x,h<=0)continue;let p=1;d.kind==="lamb"?p=Math.max(0,f/x):d.kind==="cone"?(p=Math.max(0,f/x),p=p*p*p*p*1.5+p*.12):d.kind==="win"&&(p=Math.max(0,-(u*d.nx+g*d.nz)/x)),!(p<=0)&&(t.concave&&this.blocked(e,s,d.x,d.z)||(l+=d.I*h*p/(c+.03)))}return l}blocked(t,e,i,s){let r=this.r.pts,a=[t/Lt,e/Lt],o=[i/Lt,s/Lt];a[0]+=(o[0]-a[0])*.004,a[1]+=(o[1]-a[1])*.004;for(let l=0;l<r.length;l++)if(go(a,o,r[l],r[(l+1)%r.length]))return!0;return!1}bake(t,e,i){let s=new Uint16Array(t*e*4),r=Wa.toHalfFloat;for(let o=0;o<e;o++)for(let l=0;l<t;l++){let c=i(l/(t-1),o/(e-1)),h=(o*t+l)*4;for(let d=0;d<3;d++)s[h+d]=r(Math.min(c[d],60));s[h+3]=r(1)}let a=new ws(s,t,e,Wn,Rn);return a.magFilter=a.minFilter=an,a.needsUpdate=!0,a}build(){this.clear();let{r:t,v:e,G:i}=this,s=t.pts,r=s.length,a=t.h*Lt,o=Qe(s),l=this.lamps(),c=l.eve,h=c?em:[1,1,1];this.R.setClearColor(document.documentElement.dataset.theme==="light"?14998995:1512465);let d=l.ex*(c?1.15:1),u=B=>1-.2*Math.exp(-B/.16)-.12*Math.exp(-B/.6),f=(B,k,G=0)=>[(l.amb[0]*k+(B+G)*h[0])*d,(l.amb[1]*k+(B+G)*h[1])*d,(l.amb[2]*k+(B+G)*h[2])*d],g=(B,k,G)=>new Ln({vertexShader:Wb,fragmentShader:$b,uniforms:{tL:{value:B},tM:{value:G||Bc},col:{value:new Vt(k)}}}),x=(B,k)=>{if(Ge(s,B,k)&&Ws(s,B,k)>2)return[B,k];let G=1e9,Z=[B,k],tt=0;for(let lt=0;lt<r;lt++){let St=hi(B,k,s[lt],s[(lt+1)%r]);St.d<G&&(G=St.d,Z=St.q,tt=lt)}let ct=s[tt],$=s[(tt+1)%r],nt=Ee(ct,$);return[Z[0]-($[1]-ct[1])/nt*2,Z[1]+($[0]-ct[0])/nt*2]},p=new Ts(s.map(B=>new dt(B[0]*Lt,B[1]*Lt))),m=(B,k,G,Z)=>{let tt=new Rr(p),ct=tt.attributes.position,$=new Float32Array(ct.count*2),nt=new Float32Array(ct.count*2);for(let lt=0;lt<ct.count;lt++){let St=ct.getX(lt),ht=ct.getY(lt);$[lt*2]=(St/Lt-o.x0)/o.w,$[lt*2+1]=(ht/Lt-o.y0)/o.h,nt[lt*2]=St/2.4,nt[lt*2+1]=ht/2.4}return tt.setAttribute("uvl",new Mn($,2)),tt.setAttribute("uv",new Mn(nt,2)),tt},v=B=>Math.max(24,Math.min(110,Math.round(B/7))),b=this.bake(v(o.w),v(o.h),(B,k)=>{let G=x(o.x0+o.w*B,o.y0+o.h*k),Z=Ws(s,...G)*Lt;return f(this.E(l,G[0]*Lt,a-.004,G[1]*Lt,0,-1,0),u(Z),l.fl?.9*Math.exp(-Z/.07)+.12*Math.exp(-Z/.45):0)}),y=m(a,!0),A;e.tex==="mat"?A=new Be(y,g(b,e.color)):(A=new ao(y,{textureWidth:e.tex==="gloss"?1024:512,textureHeight:e.tex==="gloss"?1024:512,clipBias:.001,multisample:e.tex==="gloss"?4:0,shader:{name:"c",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},tL:{value:null},col:{value:new Vt},gloss:{value:0}},vertexShader:Xb,fragmentShader:qb}}),A.material.uniforms.tL.value=b,A.material.uniforms.col.value=new Vt(e.color),A.material.uniforms.gloss.value=e.tex==="gloss"?1:0),A.rotation.x=Math.PI/2,A.position.y=a,i.add(A);let E=this.bake(v(o.w),v(o.h),(B,k)=>{let G=x(o.x0+o.w*B,o.y0+o.h*k);return f(this.E(l,G[0]*Lt,.004,G[1]*Lt,0,1,0),u(Ws(s,...G)*Lt))}),_=m(0);for(let B=0,k=_.index;B<k.count;B+=3){let G=k.getX(B);k.setX(B,k.getX(B+1)),k.setX(B+1,G)}let T=new Be(_,g(E,"#ffffff",Or));T.rotation.x=Math.PI/2,i.add(T);{let B=[];for(let G=0;G<r;G++){let Z=s[G],tt=s[(G+1)%r],ct=[Z[0]*Lt,Z[1]*Lt],$=[tt[0]*Lt,tt[1]*Lt];B.push(ct[0],0,ct[1],$[0],0,$[1],$[0],-.12,$[1],ct[0],0,ct[1],$[0],-.12,$[1],ct[0],-.12,ct[1])}let k=new mn;k.setAttribute("position",new Ae(B,3)),i.add(new Be(k,new zn({color:c?4932672:12171186,side:An})))}let L=(B,k={})=>new Fa({color:B,roughness:.6,...k}),C=(B,k=[1,.93,.82])=>new zn({color:new Vt(k[0]*B,k[1]*B,k[2]*B)}),O=l.amb[0]*d;this.hemi.intensity=c?Math.min(2.2,O*4+.08):2.5,this.hemi.color.setRGB(...c?em:[1,1,1]),this.dl.intensity=c?Math.min(.7,O*1.6):.7;let D=(B,k,G,Z,tt,ct=i)=>{let $=new Be(B,k);return $.position.set(G,Z,tt),ct.add($),$},U=(B,k,G,Z,tt=.5)=>{let ct=new Sa(new Sr({map:nm,blending:Xa,depthWrite:!1,depthTest:!1,color:new Vt(tt,tt*.86,tt*.66)}));ct.position.set(B,k,G),ct.scale.setScalar(Z),i.add(ct)};for(let B=0;B<r;B++){let k=s[B],G=s[(B+1)%r],Z=Ee(k,G)*Lt,tt=(G[0]-k[0])*Lt/Z,ct=(G[1]-k[1])*Lt/Z,$=-ct,nt=tt,lt=k[0]*Lt,St=k[1]*Lt,ht=new Ts([[0,0],[Z,0],[Z,a],[0,a]].map(Et=>new dt(...Et))),Tt=t.windows.filter(Et=>Et.wall===B);for(let Et of Tt){let Ot=Math.max(.01,Et.off*Lt),I=Math.min(Z-.01,(Et.off+Et.w)*Lt),Xt=Math.max(.006,Et.sill*Lt),Ft=Math.min(a-.01,(Et.sill+Et.h)*Lt);ht.holes.push(new Es([[Ot,Xt],[Ot,Ft],[I,Ft],[I,Xt]].map(ee=>new dt(...ee))))}let ye=this.bake(Math.max(12,Math.min(90,Math.round(Z/.07))),40,(Et,Ot)=>{let I=Math.max(.02,Math.min(Z-.02,Et*Z)),Xt=Math.max(.01,Math.min(a-.01,Ot*a)),Ft=lt+tt*I+$*.012,ee=St+ct*I+nt*.012,it=a-Xt;return f(this.E(l,Ft,Xt,ee,$,0,nt),u(Math.min(I,Z-I))*u(it*.8)*u(Xt*1.4),l.fl?2.1*Math.exp(-it/.06)+.62*Math.exp(-it/.28)+.12*Math.exp(-it/.9):0)}),Pt=new Rr(ht),ae=Pt.attributes.position,_e=new Float32Array(ae.count*2);for(let Et=0;Et<ae.count;Et++){let Ot=ae.getX(Et),I=ae.getY(Et);_e[Et*2]=Ot/Z,_e[Et*2+1]=I/a,ae.setXYZ(Et,lt+tt*Ot,I,St+ct*Ot)}Pt.setAttribute("uvl",new Mn(_e,2));let Zt=Pt.index,De=Et=>new F().fromBufferAttribute(ae,Zt.getX(Et)),we=De(1).sub(De(0)).cross(De(2).sub(De(0)));if(we.x*$+we.z*nt<0)for(let Et=0;Et<Zt.count;Et+=3){let Ot=Zt.getX(Et);Zt.setX(Et,Zt.getX(Et+1)),Zt.setX(Et+1,Ot)}i.add(new Be(Pt,g(ye,c?"#f3ede3":"#f4f3f0")));let cn=(Et,Ot,I,Xt,Ft,ee)=>{let it=new Ki(Ot-Et,Xt-I),fe=new Be(it,ee);return fe.position.set(lt+tt*(Et+Ot)/2+$*Ft,(I+Xt)/2,St+ct*(Et+Ot)/2+nt*Ft),fe.rotation.y=Math.atan2($,nt),i.add(fe),fe},de=(Et,Ot,I,Xt,Ft,ee,it)=>{let fe=new Be(new Hn(Ot-Et,Xt-I,ee-Ft),it);fe.position.set(lt+tt*(Et+Ot)/2+$*(Ft+ee)/2,(I+Xt)/2,St+ct*(Et+Ot)/2+nt*(Ft+ee)/2),fe.rotation.y=Math.atan2($,nt),i.add(fe)},nn=.012,He=L(16777215);for(let Et of Tt.filter(Ot=>Ot.sill<8).sort((Ot,I)=>Ot.off-I.off))Et.off*Lt>nn&&cn(nn,Et.off*Lt,.004,.07,.012,He),nn=(Et.off+Et.w)*Lt;nn<Z-.012&&cn(nn,Z-.012,.004,.07,.012,He);for(let Et of Tt){let Ot=Et.off*Lt,I=(Et.off+Et.w)*Lt,Xt=Math.max(.006,Et.sill*Lt),Ft=Math.min(a-.01,(Et.sill+Et.h)*Lt),ee=L(c?15327958:16777215),it=-.16;cn(Ot,I,Xt,Ft,it,new zn({color:c?8229032:15332347}));let fe=.05;de(Ot,I,Xt,Xt+fe,it,it+.06,ee),de(Ot,I,Ft-fe,Ft,it,it+.06,ee),de(Ot,Ot+fe,Xt,Ft,it,it+.06,ee),de(I-fe,I,Xt,Ft,it,it+.06,ee);let zt=Math.max(1,Math.round((I-Ot)/.9));for(let M=1;M<zt;M++){let H=Ot+(I-Ot)*M/zt;de(H-.03,H+.03,Xt,Ft,it,it+.06,ee)}Et.type==="floor"&&de(Ot,I,Xt+(Ft-Xt)*.36-.025,Xt+(Ft-Xt)*.36+.025,it,it+.05,ee);let Gt=(M,H,st,et,ft)=>{let pt=j=>[lt+tt*j[0]+$*j[2],j[1],St+ct*j[0]+nt*j[2]],Q=new mn;Q.setAttribute("position",new Ae([M,H,st,M,st,et].flatMap(pt),3)),i.add(new Be(Q,new zn({color:ft,side:An})))},R=c?new Vt(Math.min(.8,O*1.1),Math.min(.75,O*1),Math.min(.7,O*.85)):new Vt(.86,.86,.86);Gt([Ot,Xt,0],[Ot,Ft,0],[Ot,Ft,it],[Ot,Xt,it],R),Gt([I,Xt,0],[I,Ft,0],[I,Ft,it],[I,Xt,it],R),Gt([Ot,Ft,0],[I,Ft,0],[I,Ft,it],[Ot,Ft,it],R),Gt([Ot,Xt,0],[I,Xt,0],[I,Xt,it],[Ot,Xt,it],R),Et.sill>8&&de(Ot-.04,I+.04,Xt-.03,Xt,-.02,.12,ee)}let hn=(Et,Ot,I=.002)=>{let Xt=[lt+$*.001,St+nt*.001],Ft=new Be(new Ki(Z,Et),Ot);Ft.rotation.set(Math.PI/2,0,-Math.atan2(ct,tt)*-1,"XYZ"),Ft.position.set(Xt[0]+tt*Z/2+$*Et/2,a-I,Xt[1]+ct*Z/2+nt*Et/2),i.add(Ft)};e.prof==="shadow"?hn(.016,new zn({color:789518,side:An})):e.prof==="float"?hn(.014,l.fl?C(3.2):new zn({color:15132390})):de(0,Z,a-.012,a-5e-4,0,.01,L(16777215))}let z=L(1513499,{roughness:.45}),q=L(16777215),J=new zn({color:c?new Vt(O*.8+.02,O*.75+.02,O*.7+.02):16053490}),V=(B,k,G=36,Z=B)=>new Aa(B,Z,k,G);for(let B of e.items){let k=Xe[B.t],G=c&&k.g&&!this.off.has(k.g),Z=(B.d||k.d)*Lt,tt=B.x*Lt,ct=B.y*Lt;if(k.lin){let nt=rn(B)*Lt,lt=(B.x1+B.x2)/2*Lt,St=(B.y1+B.y2)/2*Lt,ht=-Math.atan2(B.y2-B.y1,B.x2-B.x1),Tt=(ye,Pt,ae,_e,Zt=0,De=nt)=>{let we=D(new Hn(De,Pt,ye),_e,lt+Math.sin(ht)*Zt,ae,St+Math.cos(ht)*Zt);return we.rotation.y=ht,we};B.t==="trin"?Tt(Z,.006,a-.002,z):B.t==="tron"?Tt(Z,.03,a-.015,z):k.g==="lines"?(Tt(Z+.008,.004,a-.001,q),Tt(Z,.006,a-.003,G?C(3.4):J)):B.t==="niche"?(Tt(Z+.012,.004,a-.001,q),Tt(Z,.006,a-.003,new zn({color:c?G?8022610:855311:10197656})),G&&Tt(.02,.004,a-.0085,C(3),Z*.32),Tt(.012,.006,a-.008,z)):(Tt(Z,.018,a-.009,q),Tt(.007,.004,a-.019,z,.013),Tt(.007,.004,a-.019,z,-.013));continue}let $=(nt,lt,St,ht=0,Tt=0)=>D(V(nt,.004),St,tt+ht,lt,ct+Tt);switch(B.t){case"gx53":D(V(Z/2+.008,.008),q,tt,a-.004,ct),$(Z/2-.006,a-.009,G?C(3.6):J),G&&U(tt,a-.03,ct,.42,.4);break;case"surf":D(V(Z/2,.09),q,tt,a-.045,ct),$(Z/2-.008,a-.091,G?C(3.6):J),G&&U(tt,a-.11,ct,.42,.4);break;case"mr16":D(V(Z/2,.008),q,tt,a-.004,ct),$(Z*.33,a-.009,z),$(Z*.25,a-.012,G?C(3.6):J),G&&U(tt,a-.03,ct,.38,.4);break;case"dbl":{let nt=new ii;nt.position.set(tt,0,ct),nt.rotation.y=-(B.r||0)*Math.PI/180,i.add(nt),D(new Hn(.17,.01,.09),q,0,a-.005,0,nt);for(let lt of[-.04,.04])D(V(.032,.004),z,lt,a-.011,0,nt),D(V(.024,.004),G?C(3.6):J,lt,a-.014,0,nt);G&&U(tt,a-.04,ct,.5,.4);break}case"chand":{let nt=Z/2,lt=a-.42;D(V(.055,.03,32,.045),q,tt,a-.015,ct),D(V(.006,.4,8),z,tt,a-.22,ct);let St=D(new Ua(nt,.011,10,64),z,tt,lt,ct);St.rotation.x=Math.PI/2;for(let ht=0;ht<3;ht++){let Tt=ht*Math.PI/3+(B.r||0)*Math.PI/180;D(V(.004,2*nt,6),z,tt,lt,ct).rotation.set(Math.PI/2,0,Tt)}for(let ht=0;ht<6;ht++){let Tt=ht*Math.PI/3+(B.r||0)*Math.PI/180,ye=tt+Math.cos(Tt)*nt,Pt=ct+Math.sin(Tt)*nt;D(V(.016,.045,12),z,ye,lt+.02,Pt),D(new Rs(.036,20,14),G?C(4):J,ye,lt+.072,Pt),G&&U(ye,lt+.072,Pt,.34,.42)}G&&U(tt,lt+.12,ct,1.5,.16);break}case"pend":D(V(.045,.025),z,tt,a-.012,ct),D(V(.003,.6,6),z,tt,a-.32,ct);{let nt=D(new Rs(Z/2,36,18,0,Math.PI*2,0,Math.PI/2),L(1842464,{side:An,roughness:.4}),tt,a-.62-Z/2,ct);$(Z/2-.012,a-.618-Z/2,G?C(3.4):J),G&&U(tt,a-.66-Z/2,ct,.9,.35)}break;case"panel":{let nt=new ii;nt.position.set(tt,0,ct),nt.rotation.y=-(B.r||0)*Math.PI/180,i.add(nt),D(new Hn(Z,.012,Z),q,0,a-.006,0,nt),D(new Hn(Z-.03,.004,Z-.03),G?C(2.4):J,0,a-.0135,0,nt);break}case"trl":D(V(.012,.05,12),z,tt,a-.04,ct),D(V(Z/2,.11),z,tt,a-.115,ct),$(Z/2-.008,a-.171,G?C(3.6):J),G&&U(tt,a-.19,ct,.4,.4);break;case"vent":D(V(Z/2,.012),q,tt,a-.006,ct);for(let nt=-3;nt<=3;nt++){let lt=Math.sqrt(1-(nt/4)**2)*Z*.8;D(new Hn(lt,.003,.004),z,tt,a-.013,ct+nt*Z*.11)}break;case"fire":D(V(Z/2,.02),q,tt,a-.01,ct),D(V(Z*.36,.02,32,Z*.28),q,tt,a-.03,ct),D(new Rs(.004,8,8),C(1.5,[1,.1,.1]),tt+Z*.3,a-.022,ct);break;case"pipe":D(V(Z/2,a,20),L(12172484,{metalness:.2}),tt,a/2,ct),D(V(Z/2+.02,.008),q,tt,a-.004,ct);break}}}snap(t,e){let i=[this.w,this.h,this.dpr];this.w=0,this.size(t,e,1),this.q&&(cancelAnimationFrame(this.q),this.q=0),this.now();let s=this.el.toDataURL("image/jpeg",.9);return this.w=0,i[0]&&this.size(...i),s}};function im(n){let t=new TextEncoder,e=[],i=[],s=0,r=h=>{let d=typeof h=="string"?t.encode(h):h;e.push(d),s+=d.length},a=(h,d,u)=>{i[h]=s,r(`${h} 0 obj
${d}`),u&&(r(`
stream
`),r(u),r(`
endstream`)),r(`
endobj
`)};r(`%PDF-1.4
`);let o=n.length;a(1,"<</Type/Catalog/Pages 2 0 R>>"),a(2,`<</Type/Pages/Count ${o}/Kids[${n.map((h,d)=>3+d*3+" 0 R").join(" ")}]>>`),n.forEach((h,d)=>{let u=Uint8Array.from(atob(h.url.split(",")[1]),x=>x.charCodeAt(0)),f=3+d*3,g="q 595 0 0 842 0 0 cm /I Do Q";a(f,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents ${f+1} 0 R/Resources<</XObject<</I ${f+2} 0 R>>>>>>`),a(f+1,`<</Length ${g.length}>>`,t.encode(g)),a(f+2,`<</Type/XObject/Subtype/Image/Width ${h.w}/Height ${h.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${u.length}>>`,u)});let l=s,c=3+o*3;r(`xref
0 ${c}
0000000000 65535 f 
`);for(let h=1;h<c;h++)r(String(i[h]).padStart(10,"0")+` 00000 n 
`);return r(`trailer
<</Size ${c}/Root 1 0 R>>
startxref
${l}
%%EOF`),new Blob(e,{type:"application/pdf"})}var Us=Fn,kc="potolok.auth",sm="potolok.theme",Zb=864e5,cm=14,os={get(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}},set(n,t){try{t==null?localStorage.removeItem(n):localStorage.setItem(n,JSON.stringify(t))}catch{}}},Jb={bad_phone:"Проверьте номер телефона",bad_name:"Напишите имя",weak_pass:"Пароль от 8 символов, не длиннее 72",exists:"Этот номер уже зарегистрирован",bad_login:"Номер или пароль не подходят",too_many:"Слишком много попыток. Подождите 15 минут",net:"Нет связи с сервером. Проверьте интернет",self:"Свой доступ здесь не меняют",bad_bot:"Проверьте токен бота и номер чата"},Os=n=>Jb[n]||"Не получилось. Попробуйте ещё раз",Bs=()=>new Date().toLocaleDateString("sv-SE",{timeZone:"Asia/Almaty"}),lo=n=>n.split("-").reverse().join("."),zc=n=>JSON.stringify([n?.name||"",n?.phone||"",n?.note||"",...n?.shrink?[n.shrink]:[]]),rt,Se=null,Ns=null,Hc=!1,sd,ls="idle",ks=0,oo=null;async function Wc(n,t){let e;try{e=await fetch(Us.url+"/rest/v1/rpc/ceil_"+n,{method:"POST",headers:{apikey:Us.key,"Content-Type":"application/json"},body:JSON.stringify(t)})}catch{throw"net"}if(e.status>=500)throw"net";let i=await e.text(),s=null;try{s=i?JSON.parse(i):null}catch{throw"net"}if(!e.ok)throw s?.message||"fail";if(s?.error)throw s.error;return s}var ai=(n,t={})=>Wc(n,{p_token:Se.token,...t}),zs=n=>{Se=n,os.set(kc,n)},od=()=>{let n=Se.user;return n.status==="active"&&n.role!=="admin"&&n.until&&n.until<Bs()?"expired":n.status};function rd(){let n=rt.DB,t=n.synced||{},e=[];for(let s of n.projects)t[s.id]!==s.updated&&e.push({id:s.id,updated:s.updated,data:s});let i=new Set(n.projects.map(s=>s.id));for(let s in t)i.has(s)||e.push({id:s,updated:Math.max(Date.now(),t[s]+1),deleted:!0});return e}var uo=()=>rd().length>0||rt.DB.meS!=null&&zc(rt.DB.me)!==rt.DB.meS;async function jb(){let n=rt.DB,t=Se.user.id,e=!n.since,i=rd(),s=i.filter(u=>u.data&&JSON.stringify(u.data).length>24e4),r=i.filter(u=>!s.includes(u)).slice(0,20).map(u=>({...u,data:u.data&&JSON.parse(JSON.stringify(u.data))})),a=zc(n.me),o=!e&&a!==n.meS,l=await ai("sync",{p_changes:r,p_since:n.since||null,...o?{p_me:n.me,p_me_updated:Date.now()}:{}});if(!Se||Se.user.id!==t||rt.DB!==n)return!1;n.synced??={};let c=new Set(l.rows.map(u=>u.id)),h=!1,d=!1;for(let u of r)c.has(u.id)||(u.deleted?delete n.synced[u.id]:n.synced[u.id]=u.updated);for(let u of l.rows){let f=n.projects.findIndex(p=>p.id===u.id),g=n.projects[f],x=r.find(p=>p.id===u.id);if(rt.cur&&rt.cur.id===u.id){h=!0;continue}if(!(g&&g.updated!==(x?x.updated:n.synced[u.id])&&!(g.updated<u.updated))){if(u.deleted)f>=0&&n.projects.splice(f,1),delete n.synced[u.id],d=!0;else if(rt.okP(u.data)){let p={...u.data,id:u.id,updated:u.updated};f>=0?n.projects[f]=p:n.projects.push(p),n.synced[u.id]=u.updated,d=!0}}}return h||(n.since=l.now),zc(n.me)===a&&(l.me?n.me={name:"",phone:"",note:"",...l.me}:e&&!n.me.name&&(n.me={...n.me,name:Se.user.name,phone:"+"+Se.user.phone}),n.meS=l.me?zc(n.me):""),e&&!l.rows.length&&!n.projects.length&&(n.projects.push(rt.demo()[0]),d=!0),ks=l.pending||0,zs({...Se,user:l.user,seen:Date.now()}),rt.flush(),d&&!rt.cur&&rt.$(".home")&&rt.home(),s.length&&rt.toast(`«${s[0].data.name}» слишком большой для сервера. Сохраните его файлом`),i.length-s.length>r.length||!h&&rd().length>s.length}function Fs(){return!Se||od()!=="active"?Promise.resolve():Ns?(Hc=!0,Ns):(clearTimeout(sd),ls="busy",ho(),Ns=(async()=>{try{for(let n=0;n<60&&await jb();n++);ls="ok"}catch(n){if(n==="net")ls="net";else{if(n==="auth")return um();if(["pending","blocked","expired"].includes(n)){zs({...Se,user:{...Se.user,status:n}}),Vc();return}else ls="fail",console.warn("sync",n)}}finally{Ns=null,ho(),Hc&&(Hc=!1,ls==="ok"&&hm())}})(),Ns)}function hm(){if(!Us||!Se||Ns){Hc=!!Ns;return}clearTimeout(sd),sd=setTimeout(()=>{uo()?Fs():ho()},1500)}function um(){zs(null),rt.useAccount(null),co(),fo("Вход на этом устройстве закончился. Войдите снова")}var co=()=>document.querySelectorAll(".mw").forEach(n=>n.close()),dm=n=>{rt.root.innerHTML=`<div class="gate"><div class="gin"><img src="${rt.LOGO}" alt="Логотип" width="84" height="84">${n}</div></div>`},oi=(n,t)=>`<label class="f"><span>${n}</span><input ${t}></label>`,fm='name="phone" type="tel" autocomplete="username" inputmode="tel" placeholder="+7 700 000 00 00" required',pm='type="password" autocomplete="new-password" minlength="8" maxlength="72" required',mm=()=>cd()?"":`<button class="b w" type="button" data-inst>${rt.I(rt.ic.dl,16)} Установить приложение</button>`;function $c(n,t){n.onsubmit=async e=>{e.preventDefault();let i=rt.$("[type=submit]",n),s=rt.$(".err",n);if(!i.disabled){i.disabled=!0,s.textContent="";try{await t(Object.fromEntries(new FormData(n)))}catch(r){typeof r!="string"&&console.error(r),s.textContent=Os(r)}i.disabled=!1}}}var gm=()=>{let n=rt.$(".gate [data-inst]");n&&(n.onclick=hd)};function fo(n="",t=!1){dm(`<h1>${t?"Регистрация":"Вход"}</h1>${n?`<p class="note">${n}</p>`:""}<form>${t?oi("Имя",'name="name" autocomplete="name" maxlength="80" required'):""}${oi("Телефон",fm)}${oi(t?"Придумайте пароль, от 8 символов":"Пароль",t?'name="pass" '+pm:'name="pass" type="password" autocomplete="current-password" required')}<p class="err" role="alert"></p><button class="b pri w" type="submit">${t?"Отправить заявку":"Войти"}</button></form><button class="lnk" data-sw>${t?"У меня уже есть вход":"Зарегистрироваться"}</button>${t?'<p class="mu">После заявки администратор откроет вам доступ.</p>':'<p class="mu">Забыли пароль? Напишите администратору, он задаст новый.</p>'}${mm()}`),rt.$("[data-sw]").onclick=()=>fo("",!t),t&&(rt.$(".gate").dataset.back=1),gm(),$c(rt.$(".gate form"),async e=>{zs({...await Wc(t?"register":"login",t?{p_phone:e.phone,p_name:e.name,p_pass:e.pass}:{p_phone:e.phone,p_pass:e.pass}),seen:Date.now()}),ld()})}var rm={pending:["Заявка отправлена","Администратор ещё не открыл вам доступ. Как только откроет, нажмите «Проверить»."],expired:["Срок доступа закончился","Ваши объекты сохранены. Попросите администратора продлить доступ, и всё откроется снова."],blocked:["Доступ закрыт","Ваши объекты сохранены. Чтобы вернуть доступ, напишите администратору."],offline:["Нужен интернет",`Приложение ${cm} дней не связывалось с сервером. Подключитесь к сети и нажмите «Проверить».`]};function Vc(n=od()){co(),rt.useAccount(null);let[t,e]=rm[n]||rm.pending;dm(`<h1>${t}</h1><p>${e}</p><p class="mu">${rt.esc(Se.user.name)}, +${Se.user.phone}</p><button class="b pri w" data-chk>Проверить</button>${mm()}<button class="lnk" data-out>Выйти</button>`),gm(),rt.$("[data-out]").onclick=()=>{let i=Se.token;zs(null),Wc("logout",{p_token:i}).catch(()=>{}),fo()},rt.$("[data-chk]").onclick=()=>Gc(!0)}async function Gc(n){try{let t=await ai("me");zs({...Se,user:t,seen:Date.now()}),t.status==="active"?ld():(Vc(),n&&rt.toast(t.status==="pending"?"Доступ пока не открыт":"Пока без изменений"))}catch(t){t==="auth"?um():n&&rt.toast(Os(t))}}function ld(){if(od()!=="active")return Vc();if(Date.now()-(Se.seen||0)>cm*Zb)return Vc("offline"),Gc();rt.useAccount(Se.user.id),rt.root.innerHTML="",rt.home(),Fs(),_m()}async function _m(){let n=location.hash,t=n.match(/^#(?:u=([0-9a-f-]{36})|people)$/);if(t&&(history.replaceState(history.state,"",location.pathname+location.search),Se.user.role==="admin"&&(co(),await ad(),!!t[1])))try{let e=(await ai("admin_list")).find(i=>i.id===t[1]);e?bm(e,()=>{co(),ad()}):rt.toast("Этого человека уже нет в списке")}catch(e){rt.toast(Os(e))}}var am={idle:"",busy:"Сохраняем на сервере…",ok:"Всё сохранено на сервере.",net:"Нет связи. Изменения уйдут на сервер, когда появится интернет.",fail:"Сервер не принял изменения. Они остались на этом устройстве."},Kb=()=>`<div class="note bnr"><span>Объекты хранятся в вашем аккаунте, их видите только вы. <span class="sy"></span></span>${cd()||os.get("potolok.noinst")?"":'<button class="b pri" data-a="install">Установить</button>'}</div>`;function ho(){let n=rt.$(".sy");n&&(n.textContent=ls==="ok"&&uo()?am.busy:am[ls]);let t=rt.$(".acc i");t&&(t.hidden=!ks,t.textContent=ks)}function Qb(){let n=Se.user,t=n.role==="admin",e=rt.modal(rt.mh("Аккаунт")+`<div class="mc"><div class="st"><b>${rt.esc(n.name)}</b><span>+${n.phone}</span></div><div class="st"><b>${t?"Администратор":n.until?"Доступ до "+lo(n.until):"Доступ без срока"}</b><span>${uo()?"Есть изменения, которые ещё не на сервере":"Все объекты сохранены на сервере"}</span></div>${t?`<button class="opt" data-k="people"><span><b>Люди и доступ</b><small>${ks?"Новых заявок: "+ks:"Открыть, продлить или закрыть доступ"}</small></span><i>›</i></button><button class="opt" data-k="tg"><span><b>Заявки в Telegram</b><small>Бот пишет вам о каждой новой заявке</small></span><i>›</i></button>`:""}${cd()?"":'<button class="opt" data-k="inst"><span><b>Установить приложение</b><small>Значок на экране телефона, работает и без сети</small></span><i>›</i></button>'}<button class="opt" data-k="pass"><span><b>Сменить пароль</b><small>На других устройствах придётся войти заново</small></span><i>›</i></button><button class="opt" data-k="out"><span><b>Выйти</b><small>Объекты останутся в аккаунте</small></span><i>›</i></button></div>`,"low");e.addEventListener("click",i=>{let s=i.target.closest("[data-k]")?.dataset.k;s&&(e.close(),{people:ad,tg:iM,inst:hd,pass:eM,out:tM}[s]())})}async function tM(){if(rt.toast("Сохраняем и выходим…"),await Fs(),!Se)return;let n=()=>{let t=Se.user.id,e=Se.token;zs(null),ks=0,ls="idle",rt.useAccount(null),os.set("potolok.v1:"+t,null),Wc("logout",{p_token:e}).catch(()=>{}),co(),fo()};uo()?rt.ask("Часть изменений не попала на сервер и пропадёт. Всё равно выйти?","Выйти без сохранения",n):n()}function eM(){let n=rt.modal(rt.mh("Новый пароль")+`<form class="mc">${oi("Текущий пароль",'name="old" type="password" autocomplete="current-password" required')}${oi("Новый пароль, от 8 символов",'name="nw" '+pm)}<p class="err" role="alert"></p><button class="b pri" type="submit">Сменить</button></form>`,"low");$c(rt.$("form",n),async t=>{await ai("password",{p_old:t.old,p_new:t.nw}),n.close(),rt.toast("Пароль изменён")})}var xm=(n,t,e)=>{let[i,s,r]=n.split("-").map(Number);if(!e)return new Date(Date.UTC(i,s-1,r+t)).toISOString().slice(0,10);let a=new Date(Date.UTC(i,s-1+t+1,0)).getUTCDate();return new Date(Date.UTC(i,s-1+t,Math.min(r,a))).toISOString().slice(0,10)},om=[["7 дней",7,0],["1 месяц",1,1],["3 месяца",3,1],["Год",12,1],["Без срока",null]],vm=n=>n.role==="admin"?"администратор":n.status==="pending"?"ждёт доступа":n.status==="blocked"?"закрыт":n.status==="expired"?"закончился "+lo(n.until):n.until?"до "+lo(n.until):"без срока";async function ad(){let n=rt.modal(rt.mh("Люди и доступ",`<button class="b" data-add>${rt.I(rt.ic.plus,16)} Добавить</button>`)+'<div class="mc"><input type="search" placeholder="Имя или телефон" aria-label="Поиск"><div class="ppl"><p class="mu">Загружаем…</p></div></div>'),t=[],e=rt.$(".ppl",n),i=rt.$("input",n),s=()=>{let a=i.value.trim().toLowerCase(),o=a.replace(/\D/g,"");e.innerHTML=t.filter(l=>!a||l.name.toLowerCase().includes(a)||o&&l.phone.includes(o.replace(/^8/,"7"))).map(l=>`<button class="opt ${l.status}" data-u="${l.id}"><span><b>${rt.esc(l.name)}</b><small>+${l.phone} · объектов: ${l.projects}</small></span><em>${vm(l)}</em></button>`).join("")||'<p class="mu">Никого не нашлось.</p>'},r=async()=>{try{t=await ai("admin_list"),ks=t.filter(a=>a.status==="pending").length,ho(),s()}catch(a){e.innerHTML=`<p class="err">${Os(a)}</p>`}};i.oninput=s,rt.$("[data-add]",n).onclick=()=>nM(r),e.onclick=a=>{let o=a.target.closest("[data-u]")?.dataset.u,l=t.find(c=>c.id===o);l&&bm(l,r)},await r()}function ym(n){let t=null,e=!1;return{html:`<span class="cap">Срок доступа${n>Bs()?", считая от "+lo(n):""}</span><div class="wrap">${om.map((s,r)=>`<button type="button" class="pill" data-t="${r}">${s[0]}</button>`).join("")}</div><label class="f"><span>Или последний день</span><input type="date" min="${Bs()}"></label>`,wire(s,r){let a=rt.$("[type=date]",s),o=(l,c)=>{t=l,e=!0,a.value=l||"",s.querySelectorAll("[data-t]").forEach(h=>h.classList.toggle("on",+h.dataset.t===c)),r(l)};return s.querySelectorAll("[data-t]").forEach(l=>l.onclick=()=>{let[,c,h]=om[+l.dataset.t];o(c==null?null:xm(n,c,h),+l.dataset.t)}),a.onchange=()=>a.value&&o(a.value,-1),{set:o}},get until(){return t},get pick(){return e}}}function bm(n,t){let e=n.role==="admin",i=ym(n.status==="active"&&n.until&&n.until>Bs()?n.until:Bs()),s=n.status==="blocked",r=rt.modal(rt.mh(rt.esc(n.name))+`<div class="mc"><div class="st"><b>+${n.phone}</b><span>Доступ: ${vm(n)} · объектов: ${n.projects} · ${n.seen?"последний раз в приложении: "+rt.when(n.seen):"ещё не заходил"}</span></div>${e?'<p class="mu">Доступ администратора здесь не меняется.</p>':i.html+`<p class="err" role="alert"></p><button class="b pri" data-ok disabled>Выберите срок</button><button class="opt" data-pw><span><b>Задать новый пароль</b><small>Если человек забыл свой</small></span><i>›</i></button>${s?"":'<button class="b red" data-bl>Закрыть доступ</button>'}`}<a class="b" target="_blank" rel="noopener" href="${rt.wa(n.phone,"")}">Написать в WhatsApp</a></div>`,"low");if(e)return;let a=rt.$("[data-ok]",r),o=rt.$(".err",r),l=async(h,d,u)=>{try{await ai("admin_set",{p_user:n.id,p_status:h,p_until:d}),r.close(),rt.toast(u),t()}catch(f){o.textContent=Os(f)}};i.wire(r,h=>{a.disabled=!1,a.textContent=h?"Открыть до "+lo(h):"Открыть без срока"}),a.onclick=()=>l("active",i.until,"Доступ открыт");let c=rt.$("[data-bl]",r);c&&(c.onclick=()=>rt.ask(`Закрыть доступ: ${rt.esc(n.name)}? Объекты останутся на сервере.`,"Закрыть доступ",()=>l("blocked",n.until,"Доступ закрыт"))),rt.$("[data-pw]",r).onclick=()=>{let h=rt.modal(rt.mh("Новый пароль")+`<form class="mc"><p class="mu">${rt.esc(n.name)} войдёт с этим паролем. На всех устройствах вход закроется.</p>${oi("Пароль, от 8 символов",'name="pass" type="text" autocomplete="off" minlength="8" maxlength="72" required')}<p class="err" role="alert"></p><button class="b pri" type="submit">Сохранить</button></form>`,"low");$c(rt.$("form",h),async d=>{await ai("admin_reset",{p_user:n.id,p_pass:d.pass}),h.close(),rt.toast("Пароль изменён")})}}function nM(n){let t=ym(Bs()),e=rt.modal(rt.mh("Добавить человека")+`<form class="mc">${oi("Имя",'name="name" maxlength="80" required')}${oi("Телефон",fm.replace("username","off"))}${oi("Пароль, от 8 символов",'name="pass" type="text" autocomplete="off" minlength="8" maxlength="72" required')}${t.html}<p class="err" role="alert"></p><button class="b pri" type="submit">Добавить</button></form>`,"low");t.wire(e,()=>{}).set(xm(Bs(),1,1),1),$c(rt.$("form",e),async s=>{let r=await ai("admin_add",{p_phone:s.phone,p_name:s.name,p_pass:s.pass,p_until:t.until});e.close(),n();let a=`Вход в приложение для потолков: ${location.origin+location.pathname}
Телефон: +${r.phone}
Пароль: ${s.pass}`,o=rt.modal(rt.mh("Доступ открыт")+`<div class="mc"><p>Отправьте человеку данные для входа.</p><div class="st" style="white-space:pre-wrap;overflow-wrap:anywhere">${rt.esc(a)}</div></div><div class="mf"><a class="b grn" target="_blank" rel="noopener" href="${rt.wa(r.phone,a)}">Отправить в WhatsApp</a><button class="b" data-cp>Скопировать</button></div>`,"low");rt.$("[data-cp]",o).onclick=()=>rt.copy(a)})}async function lm(n,t,e){let i;try{i=await(await fetch(`https://api.telegram.org/bot${n}/${t}`,e?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}:void 0)).json()}catch{throw"Нет связи с Telegram. Проверьте интернет"}if(i.ok)return i.result;throw i.error_code===401||i.error_code===404?"Токен не подходит":i.error_code===409?"Этот бот занят другой программой. Впишите номер чата вручную или создайте нового бота":i.error_code===400||i.error_code===403?"Бот не может написать в этот чат. Сначала отправьте боту любое сообщение":"Telegram не ответил. Попробуйте позже"}async function iM(){let n=rt.modal(rt.mh("Заявки в Telegram")+`<form class="mc" novalidate><p class="mu tgs">Загружаем…</p><p>1. В Telegram откройте @BotFather, отправьте /mybots, выберите бота и нажмите API Token. Скопируйте токен.</p>${oi("Токен бота",'name="bot" type="password" autocomplete="off" placeholder="123456:ABC..."')}<p>2. Напишите своему боту любое сообщение, потом нажмите кнопку.</p><button class="b" type="button" data-find>Найти мой чат</button>${oi("Номер чата",'name="chat" inputmode="numeric" autocomplete="off"')}<p class="err" role="alert"></p><button class="b pri" type="submit">Сохранить и прислать пробное</button><button class="b red" type="button" data-off hidden>Отключить</button></form>`,"low"),t=rt.$("form",n),e=rt.$(".err",n),i=rt.$(".tgs",n),s=rt.$("[data-off]",n),r=()=>t.bot.value.trim(),a=l=>{i.textContent=l.on?"Подключено. Новые заявки приходят в чат "+l.chat+".":"Пока не подключено.",s.hidden=!l.on},o=l=>{e.textContent=typeof l=="string"&&l.includes(" ")?l:Os(l)};rt.$("[data-find]",n).onclick=async()=>{e.textContent="";try{if(!r())throw"Сначала вставьте токен бота";let l=await lm(r(),"getUpdates"),c=l.map(h=>h.message?.chat).filter(h=>h?.type==="private").pop();if(!c)throw"Сообщений пока нет. Напишите боту и нажмите ещё раз";t.chat.value=c.id,rt.toast("Нашёл чат: "+(c.first_name||c.username||c.id))}catch(l){o(l)}},t.onsubmit=async l=>{l.preventDefault();let c=rt.$("[type=submit]",t);if(!c.disabled){c.disabled=!0,e.textContent="";try{let h=t.chat.value.trim();if(!r()||!h)throw"bad_bot";await lm(r(),"sendMessage",{chat_id:h,text:"Готово. Сюда будут приходить заявки из приложения потолков."}),a(await ai("admin_telegram",{p_bot:r(),p_chat:h})),t.bot.value="",rt.toast("Подключено. Проверьте Telegram")}catch(h){o(h)}c.disabled=!1}},s.onclick=async()=>{try{a(await ai("admin_telegram",{p_bot:""})),rt.toast("Отключено")}catch(l){o(l)}};try{a(await ai("admin_telegram"))}catch(l){i.textContent=l==="net"?Os(l):"База ещё не обновлена для Telegram."}}var cd=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0;async function hd(){if(oo){let t=oo;oo=null,t.prompt();try{await t.userChoice}catch{}return}let n=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;rt.modal(rt.mh("Установить приложение")+`<div class="mc">${n?"<p>1. Откройте эту страницу в Safari.</p><p>2. Нажмите «Поделиться»: квадрат со стрелкой вверх.</p><p>3. Выберите «На экран „Домой“» и нажмите «Добавить».</p>":"<p>1. Откройте эту страницу в Chrome.</p><p>2. Нажмите три точки справа вверху.</p><p>3. Выберите «Установить приложение» или «Добавить на главный экран».</p>"}<p class="mu">После этого значок появится на экране телефона.</p></div><div class="mf"><button class="b pri" data-x>Понятно</button></div>`,"low")}var on={on:!!Us,changed:hm,account:Qb,install:hd,banner:Kb,paint(){Us&&ho()},theme(n){return n&&os.set(sm,n),Us?os.get(sm):null},sync:Fs,init(n){rt=n,Us&&(addEventListener("beforeinstallprompt",t=>{t.preventDefault(),oo=t}),addEventListener("appinstalled",()=>{oo=null,os.set("potolok.noinst",1),rt.toast("Приложение установлено")}),"serviceWorker"in navigator&&/^https?:$/.test(location.protocol)&&navigator.serviceWorker.register("sw.js").catch(()=>{}),addEventListener("online",()=>Fs()),addEventListener("hashchange",()=>{Se&&!rt.$(".gate")&&_m()}),document.addEventListener("visibilitychange",()=>{if(!(!Se||location.hash.startsWith("#kp="))){if(document.visibilityState!=="visible"){rt.$(".home,.ed")&&uo()&&Fs();return}rt.$(".gate")?Gc():Fs()}}),addEventListener("storage",t=>{if(t.key!==kc||location.hash.startsWith("#kp="))return;os.get(kc)?.token!==Se?.token&&location.reload()}))},boot(){if(Se=os.get(kc),!Se?.token)return fo();ld(),rt.$(".gate")&&Gc()}};var Mm=(n,t,e,i,s)=>[0,1,2,3].map(r=>n[r]*t+n[4+r]*e+n[8+r]*i+n[12+r]*s),sM=(n,t,e,i)=>{let s=Mm(n.transform.inverse.matrix,...t,1),r=Mm(n.projectionMatrix,...s);return r[3]>0?[(r[0]/r[3]+1)/2*e,(1-r[1]/r[3])/2*i]:null};function rM(n,t,e){if(n&&n[5]>.9&&(e==null||Math.abs(n[13]-e)<.25))return[n[12],e??n[13],n[14]];if(e==null||!t)return null;let i=[-t[8],-t[9],-t[10]];if(i[1]>-.12)return null;let s=(e-t[13])/i[1];return s>0&&s<15?[t[12]+i[0]*s,e,t[14]+i[2]*s]:null}var Bi=n=>[n[0]*100,n[2]*100],Sm=async()=>{try{return!!await navigator.xr?.isSessionSupported("immersive-ar")}catch{return!1}};async function wm(n){let t=document.createElement("div");t.className="ar",t.innerHTML='<svg></svg><i class="cross"></i><p class="hint" role="status"></p><div class="arb"><button class="b" data-k="x">Отмена</button><button class="b" data-k="undo">Убрать</button><button class="b pri" data-k="add">Точка</button><button class="b" data-k="ok">Готово</button></div>',document.body.append(t);let e=g=>t.querySelector(g),i=e("svg"),s=e(".hint"),r,a,o=[],l=null,c=null,h=!1,d="",u=()=>{h=!0,t.remove()};try{r=await navigator.xr.requestSession("immersive-ar",{requiredFeatures:["hit-test","dom-overlay"],domOverlay:{root:t}})}catch(g){throw u(),g}r.addEventListener("end",u);try{let g=document.createElement("canvas").getContext("webgl",{xrCompatible:!0});await g.makeXRCompatible?.(),r.updateRenderState({baseLayer:new XRWebGLLayer(r,g)});let x=await r.requestReferenceSpace("local");a=await r.requestHitTestSource({space:await r.requestReferenceSpace("viewer")});let p=(m,v)=>{if(h)return;r.requestAnimationFrame(p);let b=r.renderState.baseLayer;g.bindFramebuffer(g.FRAMEBUFFER,b.framebuffer),g.clearColor(0,0,0,0),g.clear(g.COLOR_BUFFER_BIT);let y=v.getViewerPose(x);if(!y)return;let A=v.getHitTestResults(a)[0]?.getPose(x)?.transform.matrix;l=rM(A,y.transform.matrix,c),f(y.views[0])};r.requestAnimationFrame(p)}catch(g){throw r.end().catch(()=>{}),u(),g}function f(g){let x=t.clientWidth||innerWidth,p=t.clientHeight||innerHeight,m=_=>sM(g,_,x,p),v="",b=(_,T,L)=>{let C=m(_),O=m(T);if(!C||!O)return;let D=(C[0]+O[0])/2,U=(C[1]+O[1])/2,z=Xn(Math.round(Ee(Bi(_),Bi(T))));v+=`<line x1="${C[0]}" y1="${C[1]}" x2="${O[0]}" y2="${O[1]}" class="${L?"live":""}"/><rect x="${D-30}" y="${U-13}" width="60" height="24" rx="12"/><text x="${D}" y="${U+4}">${z}</text>`};for(let _=1;_<o.length;_++)b(o[_-1],o[_]);l&&o.length&&b(o.at(-1),l,!0);for(let _ of o){let T=m(_);T&&(v+=`<circle cx="${T[0]}" cy="${T[1]}" r="7"/>`)}if(l){let _=m(l);_&&(v+=`<circle cx="${_[0]}" cy="${_[1]}" r="13" class="aim"/>`)}i.innerHTML=v;let y=o.length,A=y>2&&l&&Ee(Bi(l),Bi(o[0]))<20,E=l?A?"Это первый угол. Нажмите «Готово»":y?`Угол ${y+1}. От прошлого: ${Xn(Math.round(Ee(Bi(o.at(-1)),Bi(l))))} см`:"Наведите прицел на первый угол пола и нажмите «Точка»":y?"Опустите прицел на пол":"Наведите на пол и медленно поводите телефоном";E!==d&&(s.textContent=d=E),e("[data-k=add]").disabled=!l,e("[data-k=undo]").disabled=!y,e("[data-k=ok]").disabled=y<3}t.addEventListener("beforexrselect",g=>g.preventDefault()),t.addEventListener("click",g=>{let x=g.target.closest("[data-k]")?.dataset.k;if(x){if(x==="add"&&l)c??=l[1],(!o.length||Ee(Bi(l),Bi(o.at(-1)))>3)&&o.push(l);else if(x==="undo")o.pop(),o.length||(c=null);else if(x==="x")r.end();else if(x==="ok"&&o.length>2){let p=o.map(Bi);p.length>3&&Ee(p[0],p.at(-1))<20&&p.pop(),n(p)!==!1?r.end():s.textContent="Стены пересекаются. Уберите последние точки и поставьте заново"}}})}var{fmt:te,fmt2:Pn,num:Cn,money:cs,dist:en}=xo,{K:je,V:Vr,uid:Un}=Ao,aM='<path d="M4 8h4l2-2h4l2 2h4v11H4z"/><circle cx="12" cy="13" r="3.500"/>',ih="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAGACAIAAAArpSLoAAEAAElEQVR4nOx9d5xlRbF/VXWfGyaHzZkFFlgWWCSJiAgoKgiCGMCfoGAiGJ7ZpwgKoj71+ZSnKAYUfAIqKgoCkgzknPOywC6bZ3fyzL33dFf9/uhzzpx7bpg7s5OAqc+w3HvuOd3Vfbq/XVVdXYUwnoSI0WcRcVfch1cbua6I2p74OublV7phbCt9uVCi7WPe+S93msSxQRNc32QRIsbR8BVT1zTFabrbh6WpNjj1ZDMwvjSl+vpVTuO9zE6/65cjjeU7K1Wvyo6J7R9/ZUXoRF1xYXtMKq2RKyhRNqtMjDHnqlTnnWCqpN2UdsJ4tF1ExlvVHRE/0edJ5KfsvJhIqjT+HSevWAloKqyHr3KDF1QY7uO0Nrw6u/rlTpM/SyOaNg1OJE339qvZKj91aDQSUFzWrU5ltaSxet8jlXHiPG8nD2V3VUqri988tsv+KOS7cbW8JBo76ZxMpNpblo0aax+PGVFJ3Rsne0gVThJVlGVgfFWwEc2T2vti6kw/qMxM4vqkq4SJMTFWlrj416kgSgzbz+P6ImqsfSItkhM58MrWVZ2BEQBQqTVr0ifVSGnUL76S5FJpValueJtgGm97vCvQtbps28d7qLzsxuGY0yi0gXHiZKQ0xhJQJXFrWMF4TCqNVz3pXTyuGx8jUnkSj4wtDzUyMAGvI17FiPSgcaKyTo8TiZXjOulGygZU6IrRMJdY6Mq+zonc/Ctt2ASjz1SAvGE34CfG5hp1RWmfTCQDlWiyqh5vU0sttsgJoFqE38SQGGMJaNLhdirQVMCjCaNXVWOnacypJrwYnYY5TpLIVLBAT+Jezyh4GKsXMTptYuLN/+PHQ/XFfALY2B4GxuMc3PYIHI6HUZ4FizdgTLZUpmmkNN3nLwuafk1xKu2N0ahgU61Py+7yjJUyOArfigmjqfYiIppIK29EE2/frf5TfEBO4jiZ9EGSYCD51qo/XMvZole2FWByDXtx7WmKONpUp0lnciIZmPRjVgmayJk4inkxGvYQcdquDGE/THfFsDTdRa8SGqvpULGIxH5qjTRWZraRmvfGlodh651I9/YJ7v9KtUd+hqUXJ4yfhDw+8VsBI/VuK+uOMCZVV6oIKg/OSZ8XZdl4xZ6GH1eaXuenCabqMJhErmrciSt6pHpZwzocTgxNCg+1rPMTeahnKpgYJp0HqOrrOME8OJpEBibF47RK20dRdUUJKCpiKoy5SaHJ8mSfOohTSlMEg2BqSB9TpCsSNN5c1bIDWDtNq2Cjoak58qbp1UOvmBGYXEaq2J4nS/2ZsEoTVU8WAwmaygLRpNCkSGFTR/SbdBpbzffVkhVj1DR1dt8ni5Mp6IIwucxMqa5wNNVeUO1UkyPiNPZPrlg08SbPqfbeJ14AmWo9MIk0rgbvaQlomqZpmiaNpo3QI6PpJXGapmmi6eWrYU7T9tP025+m8aOaJKDpZX+apmmaxoOmV7Zpmoo0bQN+lbhfTBuhp2mapmnSaIwloFcJbE/TNE3TmNC0BDRN0zRNE0HRbkZ8W2O88oJN0zRN0zRN0zRN0zRN0zRN0zRN0yueyuqZ0zRNr2aaInMh4iHOzyvKCD3tPDJN0/Tyopc9AE0FaJ+maZrK9OpKHVpW3psAIXAU5U8R0XSy6NXc9lckTbXxnOCnLHtjfxp+svJAvoowfuzo1ek4Oq2qJ+hlNgxqwZeJBOMRVTTVVokJo0Rgw3Hth0Qtr9o+n0hK9PBkBc8s/YzFlHhkNDagGmFywtD05QHbr0p6dVkfJpWqp2CfFB7GjLYfTcdwDay9nLJ3ju1q/DJa2EfN6vYb12qxBUzTSGlq9mEVrkb/3kf65PgZobcTfSadJkwfmdzmV2/mNAC9UmkUr3XsjdDTY6ssTWK3lLW5TrwhdqoNjJeZ5XUKE25HyoBaASiRdr5MjudyUs+YvNp4jbUU6OqtlDTW0diOuUSfVJlpE2kXK7VKjjTXa+1vMDGZq3d+2UfGlcb17Y+CgbI0LFfbOaFKZ+7oXkEpGzWOq7I3jDgk6/bsso9u1R1dp0+19XYiaUyG+4RxMvE0MVyNuYw5JhNh+7ka29TMEzo+tr/xtSwC8R6vtBS/sqXuiVevXl401fpnYviZIq1OzMGpnpZnivTaNL2SaHo4TR162Z8Fm6ZpmqaXL41GBdtOFbpGQ3LZmyOBaAJ4qEKjrn08jN+lVYyVDWhYhXdMjClj9S5GPSrGhIFKtSeux79Gn7d/VIy04aVcbScDCTZqfxejUcESRu/aua+9m0bRI5Po+jmJptay72IUabwxDKJU9pHSZ6vMq8T97qfSSsfqfZUtp/qm7cSYhxNbN/HPY7VBnCi/EgJWemSc2Kj0tfy7qL306tNs0ndVyu6CTyRXw3oqjGvtlah0LSrdiCWiCIAQ0VrLzGPOv9baVeQKd/+OiRQw7AIw5q+mypZ2otLqY2M8+KnUGxPp7hBxUr2LYIIloLGiSZc7EvQyMmqGLsrBeGVmALDWJm5raGhoaWlpb29vb2+fOXNmS0tLW1tbXV1dU1NTOp1WSmUymVQqBQCkSFh832dma21PX29/f39fT29PT09/f//mzZu3bNmydevWbdu2dXd3FwqFeC1KKffBsbGdNNK3MLYDeAz1qbGiSeekFgbGbBdsvHt/RG5O228kql5LLSr0mMu3lZgZ9h5EJCIAEJEE1iil2tra5s6du3jx4iVLlixYsGDhwoXz5s2bOXNma2trU1NTJpOJYCIiARCIrWyALBxnhkLJmpl93x8cHNy2bdvGjRtffPHFF1544Yknnnj00UdXr17d29s79AgREUVi0Yh6oMrrHtdhOdUQp/p4mIABmeCkenWBGFF7cbVTqTY06paP2qw4Ts6vtQDQOMmGtYjZ0U8OdJy+Y4yJfs1kMjvttNPy5ctXrFix8847L168eO7cua2trfX19VoHq5FDAWOM08UiUHCtZijfqKKXzhIBHxEppYjI8zyHgwDQ19e3Zs2ap5566p577rnzzjsfeuihnp6eqCittau3xj4ZlsZDOy59y7XbB8YcCGrvh7GFoRrHZIKB6DNMA9Do+KlRwpp4AHKzHQB8349qb29vX758+T777HPAAQfsuuuuixYtampqcpPcGFMoFCKjj4g42IqEplKcjYs/8X5wsCciCEPPuKIi/AIAZnaFa609z0PEXC63Zs2axx577Pbbb//Xv/71+OOP+77vHtdaW2urdGPt1p/SPtxOGtHIfMUD0IgYKCphpJUNW0HtBY6ISqdfpZVnPHgY3WibAIq6wk3pyMjS2tq6YsWKgw466OCDD16+fPm8efNSqZS1tlAo5PN5p4hhjCCBJuHFxHiV2C5bKBQNlUNIUA4fo0LiMBTJVoiYTqfT6bTneV1dnatXP3fTTTf/5S9X33nnHe7xhEBU+i5KQXlcda4aqexY3c6qK5UzicJXKQ+lYk61p0ZRQRWaFACK3zBOPFQvfHJtAU6gcBblhQsXHn300QcffPBrXvOaHXbYwfM8AMjn87lczhiD4Z5X9GCiXVETKvWzG1vuulJKKQWILAwBsiAUA02cydKK4tU5MNJapVJeJpMdGBi89957L7vssquvvnrz5s2uBKVUXC8bltsxp7JToHpLJwaAJqaE8Sh/qlitSqt2H2pnYKSPTGLrxpDctDTGENFpp5325S9/ef78+QBgjMnlctZawsAijIilu12u0xKmX6fHeZ6ntdZaB6YfZmutMcb3ffdvPp/v7u4GgIaGhnQ6nUqlPM9zTzndKl5RLpdzul5c+IKSKS3CIszMiKqhocHzvNWrV99www2XXHLJvffeCyHquULiAPQKeJUvFxpbIBvGlgkl+4vV5aCxQvpKJZcVs2tZl8aJqyo0rnq+K9yZeI0xe+211/e+999vetPhTtgJbThJRI68e9haFiZSDmjS6XS0TTYwMNDf39/f39/R0bFly5Z169Zt3Lhxw4YNXV1dvb29/f393d3d+Xy+UCgMDAx0dXWJiAOgTEjpdLq9vb2pqam1tXXWrFmtra2LFi3aY489WlpaMpmM1hoRHX65zXsAUEqFrRMAJxwF7kLpdLqpqam/v/+f//znRRdddO2111prtdYOdqFEmBqnV1BleZtIzWB0JtHx46FUv6tFGSwqbdhqarcwVapjRLQ9XTy2nMRpEgGoErxGgsCZZ55x7rnnNTU19vT2EnlaKQIriAKIICAogAIWhJkFkFLpVMrzFClr/L7+/u7u7hdeePHJp558btXqtS+tfemltZs2buru7uns3BYZg7efZs6cOXfu3JkzZy5cuHDnnXfeZ599li5dOmPGjMbGRmbO5XLOah5awEFkSD6y1nqe19TUJCK33XbbhRdeeOWVVxpjUqlUpLtBuQ4fDwAaHb1SAWj7GRixDWi8Zd3q9h1HCWloUoy+E1xjRK5qrbUxpr6+7n//94IPfOADvT29xpqUSgOhKKsFABQgiFgBQswgICkhsv5g35oXXnjiyVV33HP/4088vWrVqo2bN/X3dgOU2fNWRBDIUSJOaQUQlsjSHJihCRFDu1LIsyN3g9tlSxTe2tq600477b///gcddNA+++wzb968urq6gYHBXG7QwSsWk2t4U1MTANx2223f/e53//rXvwJAKpUyxkyYFlbJBA6TOjYmXgMt2w+jsZyMtMqpA0CTQpNob46qduiz8847//KXv3z96w/s6NjqHG0IUJEwATMCkFKe8pQCEb9gB7ea7nUDm57s3/Domueff3r15ufWbdq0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lzdWKyIBAGQCAfIUDEj2HWfd8sRmHzMMFoEFxCIDgJLA31AYNClkW1jSpK84+9BFTbnBwXxTc2ptd+a8S578830vAiIBBsJY7FSE84f61re+9aUvfam7u9s1n5mbmpquuOKKE0880fO8RDR7mAaayaZpAJoIcoKGtXaHHXb47ne/e/zxxw8ODvq+H4keECJFa2vrCy+88OlPf/rqq6922BTpDnF1KbrS0NCwyy67HHjggUccccT+++/f1tZWI0sucfvatWtXrVr17LPPPvHEE88888yaNWsGBgbcDXF90F0J3I4gOOweijDBuQkEIIXWyht3m/eDj+/bnh7w8772yBIhIAEwQFtT03d//8x5Vz7m1WWMFREBFmRBAAktR66JitgY/427zvn1F19LuQ7DoFNa64Zf3LDu/N89lGfUpJh9AQojgARZDHfbbbe777477gOtlMrlcgcccMCqVateGT5BrySaBqBxp2hX+KSTTvr2t789d+7c+MEuR85u2tDQcPXVV5955plr165NHCMotRBHmkKkmrW3t++9996HHnroG97wht133721tRUA+vv7XX4ex0bkuxjlw4h8iLu7u9esWfPEE0/cc889Dz744D333JPL5aBE9YsLHaVzOK3TeZPfe4e2X37mwDnZwqDNK600e0LA6KdTqTVb1du/fGOHT0DIzBEAccxRGxCRrVJiLH/+Hcu/8O4d+rf1gRYQU9/YdM2DA1/+xb0b+nIKwMZ8G6McIX/961+PPvro3t5ex6q1tqWl5Zvf/OZXvvKVbDabz+dr3BOcpgmgVykAjbeeH5+lbtU999xzv/rVr7r0D/GtLjdDmpqauru7zznnnB/+8IcQbs+XLTah3GGYAx4AorSoSqldd911v/32e+Mb37jffvvtsMMObvvM1Q6h+0yiEK11Op2Orv/mN785+eSTIw+amiYtAgBq9AwXXrOk/ZIvHDwzM1gwjC5APiIjNzc0nfGDBy67/SWdyRg2KACWg+31ov0tRmRE0tZe8pnXv3nPTF9/XqNnTb6xueGOVXzS9/7RleOYKgaA6GldKBROOumkSy+91PmRO4Cuq6t7+umn9913Xwepteeen6bxpmkAGq/yEwD0xz/+8bjjjuvu7o68dSP1qq6u7t///vcnP/nJhx9+uHps41IHnyI8QqQgbDObQnA6rLGxccWKFYcccsgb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MVdffbXrupVKxXGcSOOCaMV4i4nCYyPWNlB/PVjRBBAkrAcfRMQLAIqwCFg2BxE///zz++6775577nnsscfmzp1r25g+ffr555//ne9856ijjhozZkytVqtWq6FolkwmXdd95513rr766htuuGHBggUA8MYbb1x77bVrrLHGHnvsccghh2yzzTbZbJaZy+WyNFVGFRiYmFcGdTsSECQHdUEXux1yUWygJAVT51cznaMuvXfWr699iZVHwibIqMmhlr570SKwiIzIyl+O48TjcYt9VmY2Z+nApiFnQ8pxL3/gnZ03W2X7CfFCsYaEBIGND+pMd/hZEASFxKAQIvrCHV71jGM3P+zcqeXgzvquGrD3lgyWqjY82K1hK1ACgSJ0mE3Xkd8ubbK5qVSFnLrLOwbVnwPcE+z5utAuAOCIYVTZUqn3sj9L90JUJGyIA0XRYsWrlXa7tOyY1Y+MGDEC6gmzAcBxnFKpVC6XIaqqZxEWZo7FYjfddNPBBx9cKpUSiYTWeqAIIxFaFDmuEbuYRH4RAINobPYTZqON0TrmxdLptOM4zz777E9+8pPtt9/+0EMPvfHGG+fOnUtESin799133/35z3++/fbbX3DBBT09PZlMRimVSCTa2trefPPNE044YdKkSX/+858XLFgQPqKUmj179uWXX/71r399p512+v3vf//++++nUql0Oq2U8n0/FC0HKgYRAG34caupZVAO+FWp5NCJM7laKQAFYozxk5n2v9390a+ufYmU8gJfKANgrIhqF2X+5/MBQEUcW5RSq6222pfL4bAZBj8LVtwSBM5rPO2al/qqnuuYSPGrfhzU3w4LMggIIwCgUlQq6R03Sv1w3w2YjUvKYgBbi22p+7yYpPTRrwN+BkAhAA0koLCma6mtJ6tDj+7z2SNSNrA2IpqjMIpBNsAswqHYQAJaOBV35bYbCs8/7XiumBZ1QaM9WeqhrnjoJyb1lba8fUdHh4iEaiClVD6fLxaLoctPcCBFRERr7bru/fffv+eee37++efZbDaKg/rvF7H2s8CIEdopwkXAgNshYTC+7/uAmM5kMpnMJ5988pe//OVrX/vaV7/61T//+c8ffvih4ziu61phxBhj/yqlPM+bNWvWL3/5y2233fbss8/u6el56623jjnmmB122OHKK6/M5/OO41gZLXxQKeW6ruM4L7zwwm9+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",Ut=(n,t=document)=>t.querySelector(n),Jn=document.getElementById("app"),jt=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ve=(n,t=18)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`,Re={back:'<path d="M15 5l-7 7 7 7"/>',undo:'<path d="M4 9h11a5 5 0 010 10h-4M4 9l4-4M4 9l4 4"/>',dl:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',up:'<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h8"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',fit:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',rot:'<path d="M20 11a8 8 0 10-2 6M20 5v6h-6"/>',mag:'<path d="M6 4v7a6 6 0 0012 0V4M6 8h4M14 8h4M10 4v7a2 2 0 004 0V4M6 4h4M14 4h4"/>',upc:'<path d="M6 15l6-6 6 6"/>',dn:'<path d="M6 9l6 6 6-6"/>',meas:'<path d="M4 4h16v10l-6 6H4zM20 14h-6v6"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.700 1-2.500A6 6 0 0012 3z"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',doc:'<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',par:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="var(--pn)"/><circle cx="15" cy="12" r="2" fill="var(--pn)"/><circle cx="8" cy="18" r="2" fill="var(--pn)"/>',pen:'<path d="M6 6h9l4 5v7H6z"/><circle cx="6" cy="6" r="1.500"/><circle cx="15" cy="6" r="1.500"/><circle cx="19" cy="11" r="1.500"/><circle cx="6" cy="18" r="1.500"/>',walk:'<path d="M5 19V7h11M13 4l3 3-3 3M19 10v6"/>'},qc=on.on?null:"potolok.v1",ud=null,$n={get(){try{return JSON.parse(localStorage.getItem(qc))}catch{return ud}},set(n){if(!qc)return!0;ud=n,on.changed();try{return localStorage.setItem(qc,JSON.stringify(n)),!0}catch{return!1}}};Mo.shrink=()=>Nt?.me.shrink;var yd=()=>({projects:[],me:{name:"",phone:"",note:""},backup:0}),Nt=on.on?yd():$n.get();!on.on&&(!Nt||!Array.isArray(Nt.projects))&&(Nt={...yd(),projects:Dm()},$n.set(Nt));function oM(n){clearTimeout(dd),Bt=null,ud=null,qc=n?"potolok.v1:"+n:null;let t=n&&$n.get();Nt=t&&Array.isArray(t.projects)?t:yd(),bd()}function Dm(){let n=Yr("Гостиная"),t=n.rooms[0];t.pts=[[0,0],[450,0],[450,497],[101,497],[0,360]],t.windows=[{id:Un(),wall:4,type:"floor",w:180,h:240,sill:0,off:90}],t.variants[0].items=[{id:Un(),t:"chand",x:225,y:240,r:0},{id:Un(),t:"l50",x1:163,y1:28,x2:412,y2:28},{id:Un(),t:"l50",x1:412,y1:28,x2:412,y2:256},{id:Un(),t:"niche",x1:8,y1:85,x2:8,y2:275}],t.variants[0].price=6e5;let e=JSON.parse(JSON.stringify(t.variants[0]));e.id=Un(),e.name="Вариант 2: парящий",e.prof="float",e.tex="gloss",e.price=78e4,e.items=[{id:Un(),t:"pend",x:225,y:240,r:0},...jr(t.pts,"gx53",3,3,70,Ge).filter(r=>Math.hypot(r.x-225,r.y-240)>60),e.items[3]],t.variants.push(e);let i=Yr("Офис"),s=i.rooms[0];return s.name="Кабинет",s.pts=[[0,0],[1200,0],[1200,600],[0,600]],s.variants[0].items=jr(s.pts,"gx53",4,8,60,Ge),i.updated-=864e5,[n,i]}var Kc=()=>(Nt.theme||on.theme())==="light"?"light":"dark",bd=()=>{document.documentElement.dataset.theme=Kc(),document.querySelector("meta[name=theme-color]")?.setAttribute("content",Kc()==="light"?"#ffffff":"#1c1815")};bd();var w={room:null,tab:"meas",view:"2d",open:!0,sel:null,draft:null,snap:!0,step:1,hist:[],vp:null,day:"day",off:new Set,cam:"eye",shape:"rect",q:"",sort:"new",find:"",grid:{t:"gx53",r:2,c:3,o:60},guides:[],prev:null,dg:null},Bt=null,tn=null,ze=null,dd,Qt=()=>Bt.rooms.find(n=>n.id===w.room)||Bt.rooms[0],Le=()=>Vr(Qt()),us=()=>w.sel?.k==="item"?Le().items.find(n=>n.id===w.sel.id):null,hs=()=>w.sel?.k==="win"?Qt().windows.find(n=>n.id===w.sel.id):null;function ds(){Bt&&(Bt.updated=Math.max(Date.now(),(Nt.synced?.[Bt.id]||0)+1)),Ut(".dot")?.classList.add("busy"),clearTimeout(dd),dd=setTimeout(()=>{let t=$n.set(Nt);Ut(".dot")?.classList.remove("busy"),!t&&!w.warned&&(w.warned=1,$t("Браузер не даёт сохранять данные. Скачайте копию проекта"))},350)}addEventListener("pagehide",()=>{Qm||$n.set(Nt)});var Nm=()=>{w.hist.push(JSON.stringify(Bt)),w.hist.length>60&&w.hist.shift()};function Kt(n){Nm(),n(),ds(),ue()}function Um(){if(w.draft){Ed();return}if(!w.hist.length)return;let n=JSON.parse(w.hist.pop()),t=Nt.projects.indexOf(Bt);Bt=Nt.projects[t]=n,w.sel=null,Bt.rooms.some(e=>e.id===w.room)||(w.room=Bt.rooms[0].id),ds(),ue()}var Em;function $t(n){let t=Ut(".toast");t||(t=document.createElement("div"),t.className="toast",t.setAttribute("role","status"),document.body.append(t)),t.textContent=n,t.classList.add("on"),clearTimeout(Em),Em=setTimeout(()=>t.classList.remove("on"),2800)}var Md=()=>typeof window.claude?.use=="function";async function zr(n,t){if(Md()){try{let i=await window.claude.use("downloads");if(!i)throw 0;await i.save({filename:t,data:n})}catch{$t("Файл не сохранён. Разрешите скачивание или откройте сайт файлом")}return}let e=document.createElement("a");e.href=URL.createObjectURL(n),e.download=t,document.body.append(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),2e4)}var Qc=n=>n.replace(/[\\/:*?"<>|]+/g," ").trim()||"проект";async function Sd(n){try{await navigator.clipboard.writeText(n)}catch{let t=document.createElement("textarea");t.value=n,document.body.append(t),t.select(),document.execCommand("copy"),t.remove()}$t("Скопировано")}var sh=n=>{let t=String(n||"").replace(/\D/g,"");return t.length===11&&t[0]==="8"&&(t="7"+t.slice(1)),t.length===10&&(t="7"+t),t},Fm=(n,t)=>`https://wa.me/${sh(n)}?text=${encodeURIComponent(t)}`,fs=n=>new Date(n).toLocaleDateString("ru-RU");function fd(n){let t=new Date(n),e=new Date,i=t.toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"}),s=Math.round((new Date(e).setHours(0,0,0,0)-new Date(n).setHours(0,0,0,0))/864e5);return s===0?"сегодня, "+i:s===1?"вчера, "+i:fs(n)}function ki(n,t=""){let e=document.createElement("div");return e.className="mw "+t,e.innerHTML=`<div class="mb" role="dialog" aria-modal="true">${n}</div>`,e.addEventListener("pointerdown",i=>{i.target===e&&(e.shut=1)}),e.addEventListener("click",i=>{i.target===e&&e.shut||i.target.closest("[data-x]")?e.close():e.shut=0}),e.close=()=>{e.onclose?.(),e.remove()},document.body.append(e),e}addEventListener("keydown",n=>{if(n.key==="Escape"){let t=[...document.querySelectorAll(".mw")].pop();t?t.close():w.sel&&Bt&&!Ut(".pe")&&(w.sel=null,ue())}(n.ctrlKey||n.metaKey)&&n.key==="z"&&Bt&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&(n.preventDefault(),Um()),(n.key==="Delete"||n.key==="Backspace")&&Bt&&w.sel&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&ps.selDel()});var zi=(n,t="")=>`<div class="mh"><h2>${n}</h2><div class="row">${t}<button class="ib" data-x aria-label="Закрыть">${ve(Re.x)}</button></div></div>`;function Yc(n,t,e){let i=ki(zi(n)+`<div class="mf"><button class="b red" data-ok>${t}</button><button class="b" data-x>Отмена</button></div>`,"low");Ut("[data-ok]",i).onclick=()=>{i.close(),e()}}function bi(){Bt=null,Hr();let n=w.q.toLowerCase(),t=Nt.projects.filter(s=>s.name.toLowerCase().includes(n));t.sort({new:(s,r)=>r.updated-s.updated,old:(s,r)=>s.updated-r.updated,name:(s,r)=>s.name.localeCompare(r.name,"ru"),area:(s,r)=>qs(r)-qs(s)}[w.sort]);let e=Nt.backup?`Последняя копия: ${fd(Nt.backup)}.`:"Копию вы пока не делали.",i=t.map(s=>{let r=s.rooms[0];return`<article class="card"><button class="th" data-a="edit" data-id="${s.id}" aria-label="Открыть ${jt(s.name)}">${Qr(r,Vr(r),300,130,yh,!0)}</button><h3>${jt(s.name)}</h3><p class="mu">${te(qs(s))} м² · светильников: ${vh(s)} · ${fd(s.updated)}</p><div class="row"><button class="b pri gr" data-a="edit" data-id="${s.id}">Редактировать</button><button class="b" data-a="look" data-id="${s.id}">Просмотр</button><button class="ib" data-a="dup" data-id="${s.id}" aria-label="Дублировать">${ve(Re.copy)}</button><button class="ib redt" data-a="del" data-id="${s.id}" aria-label="Удалить">${ve(Re.trash)}</button></div></article>`}).join("")||`<p class="mu empty">${Nt.projects.length?"Ничего не нашлось.":"Проектов пока нет. Нажмите «Новый проект»."}</p>`;if(Ut(".home")){Ut(".cards").innerHTML=i,Ut(".bk")&&(Ut(".bk").textContent=e);return}Jn.innerHTML=`<div class="home"><header class="top"><span class="logo"><img src="${ih}" alt="Логотип"></span>${on.on?`<button class="ib acc" data-a="acc" aria-label="Аккаунт">${ve('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>')}<i hidden></i></button>`:""}<button class="ib th2" data-a="theme" aria-label="Сменить тему">${ve(Kc()==="dark"?'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600l1.400 1.400M17 17l1.400 1.400M5.600 18.400L7 17M17 7l1.400-1.400"/>':'<path d="M20 14A8 8 0 0110 4a8 8 0 1010 10z"/>')}</button></header><main><div class="hh"><h1>Объекты</h1><div class="row"><button class="b gh" data-a="imp">${ve(Re.up,16)} Загрузить</button><button class="b gh" data-a="backup">${ve(Re.dl,16)} Копия</button><button class="b pri" data-a="new">${ve(Re.plus,16)} Новый проект</button></div></div>
 ${on.on?on.banner():`<div class="note bnr"><span>Все объекты лежат в памяти этого телефона или компьютера. <span class="bk">${e}</span> Сохраняйте копию: после очистки браузера вернуть их не получится.</span><button class="b pri" data-a="backup">Скачать копию</button></div>`}
 <div class="row flt"><input type="search" placeholder="Поиск по названию" aria-label="Поиск по названию" data-i="q" value="${jt(w.q)}"><select data-c="sort" aria-label="Сортировка">${[["new","Сначала новые"],["old","Сначала старые"],["name","По названию"],["area","По площади"]].map(s=>`<option value="${s[0]}" ${w.sort===s[0]?"selected":""}>${s[1]}</option>`).join("")}</select></div><div class="cards">${i}</div></main></div>`,on.paint()}function Tm(n,t){Bt=Nt.projects.find(e=>e.id===n),Object.assign(w,{room:Bt.rooms[0].id,tab:"meas",view:t?"both":"2d",open:!!t||innerWidth>=900,sel:null,draft:null,hist:[],vp:null,off:new Set,day:"day",cam:"eye",auto:!1,dg:null}),cM(),ue(),t&&$t("Начните с размеров комнаты: любой способ на панели")}var lM=[["meas","Замер","meas"],["light","Свет","bulb"],["show","Показ","eye"],["kp","КП","doc"],["par","Параметры","par"]];function cM(){Jn.innerHTML=`<div class="ed"><header class="top"><button class="ib" data-a="home" aria-label="К проектам">${ve(Re.back)}</button><input class="pn" data-c="pname" aria-label="Название проекта"><i class="dot" title="Сохранено"></i><div class="seg vs">${[["2d","2D"],["both","2D+3D"],["3d","3D"]].map(t=>`<button data-a="view" data-v="${t[0]}">${t[1]}</button>`).join("")}</div><button class="ib un" data-a="undo" aria-label="Отменить">${ve(Re.undo)}</button><button class="ib pri" data-a="exp" aria-label="Скачать">${ve(Re.dl)}</button></header>
 <div class="stage"><section class="plan"><div class="dtb"></div><span class="tag">План · см</span><svg id="svg" font-family="Manrope,Arial,sans-serif"></svg><div class="ptools"><button class="b sm" data-a="snap">${ve(Re.mag,15)} Привязка</button><select class="sm" data-c="step" aria-label="Шаг">${[1,5,10,50].map(t=>`<option value="${t}">${t} см</option>`).join("")}</select><span class="gr"></span><button class="ib" data-a="zo" aria-label="Уменьшить">${ve(Re.minus)}</button><button class="ib" data-a="zi" aria-label="Увеличить">${ve(Re.plus)}</button><button class="ib" data-a="fit" aria-label="Показать целиком">${ve(Re.fit)}</button></div><div class="selbar"></div></section>
 <section class="v3"><span class="tag">3D</span><div class="v3r"><div class="seg dn"><button data-a="day" data-v="day">День</button><button data-a="day" data-v="eve">Вечер</button></div><div class="chips"></div></div><div class="seg cams">${[["eye","С уровня глаз"],["top","Обзор"],["low","Снизу"],["sec","Разрез"]].map(t=>`<button data-a="cam" data-v="${t[0]}">${t[1]}</button>`).join("")}</div></section></div>
 <aside class="panel"><button class="hide" data-a="tog">${ve(Re.dn,16)} Скрыть</button><div class="pc"></div></aside>
 <button class="ptog" data-a="tog">${ve(Re.upc,16)} Панель</button><nav class="tabs">${lM.map(t=>`<button data-a="tab" data-v="${t[0]}">${ve(Re[t[2]],20)}<span>${t[1]}</span></button>`).join("")}</nav></div>`;try{tn??=new Br}catch{tn=null,Ut(".v3").insertAdjacentHTML("beforeend",'<p class="no3">Этот браузер не показывает 3D. Откройте файл в Chrome или Safari.</p>')}tn&&(tn.key=null,Ut(".v3").prepend(tn.el));let n=new ResizeObserver(()=>{if(!Ut(".ed")){n.disconnect();return}let t=Ut(".plan").getBoundingClientRect();t.width&&(t.width!==w.pw||t.height!==w.ph)&&(w.pw=t.width,w.ph=t.height,w.vp=null,ln());let e=Ut(".v3").getBoundingClientRect();tn?.size(e.width,e.height)});n.observe(Ut(".plan")),n.observe(Ut(".v3")),uM()}var Am="";function ue(){if(!Bt)return;let n=Ut(".ed");if(!n)return;let t=Qt();n.dataset.view=w.view,n.dataset.tab=w.tab,n.classList.toggle("open",w.open),Ut(".pn").value=Bt.name,n.querySelectorAll(".vs button").forEach(i=>i.classList.toggle("on",i.dataset.v===w.view)),n.querySelectorAll(".tabs button").forEach(i=>i.classList.toggle("on",i.dataset.v===w.tab||i.dataset.v==="par"&&w.sel&&w.open)),Ut(".un").disabled=!w.hist.length&&!w.draft,Ut("[data-a=snap]").classList.toggle("pri",w.snap),Ut("[data-c=step]").value=w.step;let e=Ut(".dtb");e.innerHTML=w.draft?`<button data-a="dPop">Убрать точку</button><button data-a="dMove" class="${w.draft.move?"on2":""}">Переместить</button><button class="on" data-a="dClose">Замкнуть</button><button data-a="dCancel">Отмена</button>`:"",e.hidden=!w.draft,ln(),eh(),Om()}function Om(n){if(!tn||w.view==="2d")return;let t=Qt(),e=Le();Ut(".chips").innerHTML=w.day==="eve"?wo(e).map(r=>`<button class="chip ${w.off.has(r)?"":"on"}" data-a="grp" data-v="${r}"><i></i>${Xr[r]}</button>`).join(""):"",Ut(".ed").querySelectorAll(".dn button").forEach(r=>r.classList.toggle("on",r.dataset.v===w.day)),Ut(".ed").querySelectorAll(".cams button").forEach(r=>r.classList.toggle("on",r.dataset.v===w.cam));let i=JSON.stringify([t.id,t.h,t.pts,t.windows,e.items,e.tex,e.color,e.prof,w.day,[...w.off]]);if(i===Am&&tn.key&&!n)return;Am=i,tn.mode=w.day,tn.off=new Set(w.off),tn.view=w.cam,tn.set(t,e);let s=Ut(".v3").getBoundingClientRect();tn.size(s.width,s.height)}var Je=(n,t)=>[n*w.vp.k+w.vp.ox,t*w.vp.k+w.vp.oy],Bm=(n,t)=>[(n-w.vp.ox)/w.vp.k,(t-w.vp.oy)/w.vp.k];function km(){let n=w.pw||360,t=w.ph||500,e=innerWidth<900,i=e&&w.open&&w.view==="2d";w.vp=Kr(Qt().pts,n,i?Math.max(220,t*.62):t,[w.draft?80:52,48,i?30:w.sel?.k==="item"?118:76,48])}function ln(){let n=Ut("#svg");if(!n||w.view==="3d"||!w.pw)return;w.vp||km();let t=Qt(),e=Le(),i=w.vp.k,s=w.pw,r=w.ph,a=yh,o="",c=([10,50,100,500].find(x=>x*i>=22)||1e3)*i,h=(w.vp.ox%c+c)%c,d=(w.vp.oy%c+c)%c;if(o+=`<defs><pattern id="gd" x="${h-c/2}" y="${d-c/2}" width="${c}" height="${c}" patternUnits="userSpaceOnUse"><circle cx="${c/2}" cy="${c/2}" r="1" fill="var(--tx)" fill-opacity=".16"/></pattern></defs><rect width="${s}" height="${r}" fill="url(#gd)"/>`,w.draft){let x=t.pts.map(b=>Je(...b));o+=`<path d="M${x.map(b=>b.join(" ")).join("L")}Z" fill="none" stroke="var(--tx)" stroke-opacity=".35" stroke-dasharray="6 5"/>`;let p=w.draft.pts,m=p.map(b=>Je(...b)),v=p.length;if(v>1){o+=`<path d="M${m.map(y=>y.join(" ")).join("L")}" fill="none" stroke="var(--bl)" stroke-width="2.5"/>`;let b=en(p[0],p[v-1]);v>2&&(o+=`<path d="M${m[0].join(" ")}L${m[v-1].join(" ")}" stroke="var(--mu)" stroke-dasharray="3 4"/>`);for(let y=0;y<v-1;y++){let A=en(m[y],m[y+1])||1,E=(m[y+1][1]-m[y][1])/A,_=-(m[y+1][0]-m[y][0])/A;o+=ui((m[y][0]+m[y+1][0])/2+E*20,(m[y][1]+m[y+1][1])/2+_*14,te(en(p[y],p[y+1])),{bg:"var(--pn)",c:"var(--tx)"})}o+=ui((m[0][0]+m[v-1][0])/2,(m[0][1]+m[v-1][1])/2+(v===2?14:0),"до старта "+te(b),{bg:"var(--pn)",c:"var(--tx)"})}m.forEach((b,y)=>o+=`<circle cx="${b[0]}" cy="${b[1]}" r="${y?4.5:7}" fill="${y?"var(--bl)":"var(--pn)"}" stroke="var(--bl)" stroke-width="2"/>`)}else{let x=e.color==="#ffffff"?a.fill:hM(e.color);o+=Mh(t,e,Je,i,a,{fill:x,edit:!0,fade:w.tab==="meas",selWall:w.sel?.k==="wall"?w.sel.i:null,selWin:w.sel?.id,selItem:w.sel?.id,big:w.tab==="meas"}),(w.tab==="meas"||w.dg)&&t.diags.forEach((v,b)=>{let y=Je(...t.pts[v.a]),A=Je(...t.pts[v.b]);o+=`<path d="M${y.join(" ")}L${A.join(" ")}" stroke="var(--dg)" stroke-dasharray="6 4" stroke-width="1.4"/>`+ui((y[0]+A[0])/2,(y[1]+A[1])/2+(b%2?14:-14),te(en(t.pts[v.a],t.pts[v.b])),{bg:"var(--dg)",at:`data-lab="diag:${b}"`})}),w.dg&&t.pts.forEach((v,b)=>{let y=Je(...v);o+=`<circle cx="${y[0]}" cy="${y[1]}" r="11" fill="${w.dg.a===b?"var(--dg)":"none"}" stroke="var(--dg)" stroke-width="2"/>`});let p=us();if(p){for(let[v,b]of bh(t.pts,p).entries()){let y=Je(...b.p),A=Je(...b.q);o+=`<path d="M${y.join(" ")}L${A.join(" ")}" stroke="var(--bl)" stroke-dasharray="4 3"/>`+ui((y[0]+A[0])/2,(y[1]+A[1])/2,te(b.val),{bg:"var(--bl)",at:`data-lab="dim:${v}"`})}if(je[p.t].lin){let v=Je(p.x1,p.y1),b=Je(p.x2,p.y2),y=en(v,b)||1,A=-(b[1]-v[1])/y,E=(b[0]-v[0])/y;o+=ui((v[0]+b[0])/2+A*(Math.abs(A)>.7?-30:20),(v[1]+b[1])/2+E*22,te(rn(p)),{bg:"var(--bl)",at:`data-lab="len:${p.id}"`});for(let _ of[v,b])o+=`<circle cx="${_[0]}" cy="${_[1]}" r="6" fill="var(--pn)" stroke="var(--bl)" stroke-width="2.4"/>`}}let m=hs();if(m){let v=wi(t.pts,m),b=t.pts[m.wall],y=t.pts[(m.wall+1)%t.pts.length];[[b,v.a,m.off,"a"],[v.b,y,v.l-m.off-m.w,"b"]].forEach(([A,E,_,T])=>{let L=34/i,C=Je(A[0]+v.n[0]*L,A[1]+v.n[1]*L),O=Je(E[0]+v.n[0]*L,E[1]+v.n[1]*L);o+=`<path d="M${C.join(" ")}L${O.join(" ")}" stroke="var(--bl)"/>`,_>.5&&(o+=ui((C[0]+O[0])/2,(C[1]+O[1])/2,te(_),{bg:"var(--bl)",at:`data-lab="win:${T}"`}))})}if(w.prev){let v=w.prev.map(b=>Je(...b));o+=`<path d="M${v.map(b=>b.join(" ")).join("L")}Z" fill="var(--bl)" fill-opacity=".14" stroke="var(--rd)" stroke-width="2" stroke-dasharray="6 3"/>`}}for(let x of w.guides)o+=`<path d="${x.x!=null?`M${x.x*i+w.vp.ox} 0V${r}`:`M0 ${x.y*i+w.vp.oy}H${s}`}" stroke="var(--bl)" stroke-dasharray="5 4"/>`;n.setAttribute("viewBox",`0 0 ${s} ${r}`),n.innerHTML=o;let u=us(),f=hs(),g=Ut(".selbar");g.hidden=!(u||f)||!!w.draft,u?g.innerHTML=`<span>${jt(Ys(u))}</span><button class="ib" data-a="selRot" aria-label="Повернуть">${ve(Re.rot,16)}</button><button class="ib" data-a="selDup" aria-label="Дублировать">${ve(Re.copy,16)}</button><button class="ib" data-a="selDel" aria-label="Удалить">${ve(Re.trash,16)}</button><button class="ib" data-a="desel" aria-label="Снять выделение">${ve(Re.x,16)}</button>`:f&&(g.innerHTML=`<span>Окно ${te(f.w)} × ${te(f.h)}</span><button class="ib" data-a="selDel" aria-label="Удалить">${ve(Re.trash,16)}</button><button class="ib" data-a="desel" aria-label="Снять выделение">${ve(Re.x,16)}</button>`)}var hM=n=>`color-mix(in srgb,${n} 26%,var(--fl))`,Hs=n=>w.snap?Math.round(n/w.step)*w.step:le(n);function uM(){let n=Ut("#svg"),t=new Map,e=null,i=r=>{let a=n.getBoundingClientRect();return[r.clientX-a.left,r.clientY-a.top]};n.addEventListener("pointerdown",r=>{Hr(!0);try{n.setPointerCapture(r.pointerId)}catch{}let a=i(r);if(t.set(r.pointerId,a),t.size===2){e?.drag&&e.moved&&ds(),e?.add&&(w.draft.pts.pop(),ln());let[o,l]=[...t.values()];e={pinch:1,d:en(o,l),c:[(o[0]+l[0])/2,(o[1]+l[1])/2],vp:{...w.vp}};return}t.size>2||(e=dM(a,r),e.s=a,e.vp={...w.vp})}),n.addEventListener("pointermove",r=>{if(!t.has(r.pointerId)||!e)return;let a=i(r);if(t.set(r.pointerId,a),e.pinch){if(t.size<2)return;let[o,l]=[...t.values()],c=[(o[0]+l[0])/2,(o[1]+l[1])/2],h=Math.max(.02,Math.min(12,e.vp.k*en(o,l)/(e.d||1))),d=h/e.vp.k;w.vp={k:h,ox:c[0]-(e.c[0]-e.vp.ox)*d,oy:c[1]-(e.c[1]-e.vp.oy)*d},ln();return}!e.moved&&!e.add&&en(a,e.s)<6||(e.moved||(e.moved=1,e.drag&&!e.draft&&Nm()),e.drag||e.add?(e.drag(Bm(...a),a),ln()):(w.vp={k:w.vp.k,ox:e.vp.ox+a[0]-e.s[0],oy:e.vp.oy+a[1]-e.s[1]},ln()))});let s=r=>{if(!t.delete(r.pointerId))return;if(!e||e.pinch){t.size||(e=null);return}let a=e;if(e=null,w.guides=[],r.type==="pointercancel"){ln();return}a.moved||a.add?(a.end&&a.end(),a.drag&&!a.draft&&ds(),ue()):a.tap?.()};n.addEventListener("mousedown",r=>r.preventDefault()),n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s),n.addEventListener("wheel",r=>{r.preventDefault(),Zc(Math.exp(-r.deltaY*.0015),i(r))},{passive:!1})}function Zc(n,t=[w.pw/2,w.ph/2]){w.vp||km();let e=Math.max(.02,Math.min(12,w.vp.k*n));n=e/w.vp.k,w.vp={k:e,ox:t[0]-(t[0]-w.vp.ox)*n,oy:t[1]-(t[1]-w.vp.oy)*n},ln()}function Xc(n,t,e=8){let[i,s]=[Hs(n[0]),Hs(n[1])];if(w.guides=[],w.snap){let r=e/w.vp.k,a=r,o=r;for(let l of t){let c=Math.abs(n[0]-l[0]),h=Math.abs(n[1]-l[1]);c<a&&(a=c,i=l[0]),h<o&&(o=h,s=l[1])}a<r&&w.guides.push({x:i}),o<r&&w.guides.push({y:s})}return[i,s]}function dM(n,t){let e=Qt(),i=Le(),s=Bm(...n),r=e.pts.length;if(w.draft){let h=w.draft,d=h.pts.findIndex(g=>en(Je(...g),n)<20);if(h.walk)return{tap(){}};if(!h.move&&d===0&&h.pts.length>2)return{tap:ps.dClose};if(d>=0)return{draft:1,drag:g=>{h.pts[d]=Xc(g,h.pts.filter((x,p)=>p!==d))},tap(){d===0&&h.pts.length<3&&$t("Поставьте ещё точки, чтобы замкнуть контур")}};if(h.move)return{};let u=h.pts.slice(-1).concat(h.pts.slice(0,1)),f=g=>Xc(g,u,12);return h.pts.push(f(s)),ln(),{add:1,draft:1,drag:g=>{h.pts[h.pts.length-1]=f(g)},end(){let g=h.pts,x=g.length;x>1&&en(g[x-1],g[x-2])<2?g.pop():w.draft&&pM()}}}let a=t.target.closest?.("[data-lab]");if(a){let h=a.dataset.lab;return{tap:()=>Rm(h)}}if(w.dg){let h=e.pts.findIndex(d=>en(Je(...d),n)<24);return{tap(){if(h<0)return;if(w.dg.a==null){w.dg.a=h,$t("Теперь второй угол"),ln();return}let d=w.dg.a;if(d===h){w.dg.a=null,ln();return}if((d+1)%r===h||(h+1)%r===d)return $t("Это стена. Выберите углы наискосок");w.dg=null,Kt(()=>e.diags.push({a:d,b:h}));let u=e.diags.length-1;Rm("diag:"+u)}}}let o=us(),l=(h,d)=>{let u=[h["x"+(3-d)],h["y"+(3-d)]];return f=>{let[g,x]=[Hs(f[0]),Hs(f[1])];if(w.guides=[],w.snap){let p=9/w.vp.k,m=0;for(let v of i.items)if(v!==h&&je[v.t].lin)for(let b of[[v.x1,v.y1],[v.x2,v.y2]])Math.hypot(f[0]-b[0],f[1]-b[1])<p*1.6&&([g,x]=b,m=1);if(Math.abs(x-u[1])<p)x=u[1],w.guides.push({y:x});else if(Math.abs(g-u[0])<p)g=u[0],w.guides.push({x:g});else if(!m){let v=g-u[0],b=x-u[1];Math.abs(Math.abs(v)-Math.abs(b))<p&&(x=u[1]+Math.sign(b)*Math.abs(v))}}Math.hypot(g-u[0],x-u[1])>=5&&(h["x"+d]=g,h["y"+d]=x)}};if(o&&je[o.t].lin){for(let h of[1,2])if(en(Je(o["x"+h],o["y"+h]),n)<20)return{drag:l(o,h)}}if(w.tab==="meas"){let h=e.pts.findIndex(d=>en(Je(...d),n)<20);if(h>=0){let d=e.pts[h];return{drag:u=>{let f=Xc(u,e.pts.filter((x,p)=>p!==h)),g=e.pts.map((x,p)=>p===h?f:x);Gi(g)&&(e.pts=g,zm(e))},tap(){w.sel=null,ue()}}}}let c=()=>{for(let h of e.windows){let d=wi(e.pts,h);if(hi(...s,d.a,d.b).d*w.vp.k<18){let f=hi(...s,e.pts[h.wall],e.pts[(h.wall+1)%r]).t*d.l-h.off;return{drag:g=>{w.sel={k:"win",id:h.id};let x=e.pts[h.wall],p=(g[0]-x[0])*d.u[0]+(g[1]-x[1])*d.u[1],m=Hs(p-f),v=(d.l-h.w)/2;w.snap&&Math.abs(m-v)<8/w.vp.k&&(m=v);let b=e.windows.filter(y=>y!==h&&y.wall===h.wall);m=Math.max(0,Math.min(d.l-h.w,m)),b.some(y=>m<y.off+y.w&&m+h.w>y.off)||(h.off=le(m))},tap(){w.sel={k:"win",id:h.id},w.open=!0,ue()}}}}};if(w.tab==="meas"){let h=c();if(h)return h}else{let h=null,d=1e9;for(let u of i.items){let f;je[u.t].lin?f=hi(...s,[u.x1,u.y1],[u.x2,u.y2]).d-je[u.t].d/2:f=Math.hypot(s[0]-u.x,s[1]-u.y)-(u.d||je[u.t].d)/2,f*=w.vp.k,u===o&&(f-=6),f<14&&f<d&&(d=f,h=u)}if(h){let u=h,f={...u};return{tap(){w.sel={k:"item",id:u.id},ue()},drag:g=>{w.sel={k:"item",id:u.id};let x=g[0]-s[0],p=g[1]-s[1];if(w.guides=[],je[u.t].lin){let m=Hs(f.x1+x),v=Hs(f.y1+p),b=m-f.x1,y=v-f.y1,A=f.x2+b,E=f.y2+y;Ge(e.pts,(m+A)/2,(v+E)/2)&&(u.x1=m,u.y1=v,u.x2=le(A),u.y2=le(E))}else{let m=Qe(e.pts),v=i.items.filter(y=>y!==u&&!je[y.t].lin).map(y=>[y.x,y.y]).concat([[m.x0+m.w/2,m.y0+m.h/2]]),b=Xc([f.x+x,f.y+p],v,7);u.t==="trl"&&(b=fM(b,i,24/w.vp.k)),Ge(e.pts,...b)&&(u.x=le(b[0]),u.y=le(b[1]))}}}}}return{tap(){if(w.tab==="meas"){let h=-1,d=16;for(let u=0;u<r;u++){let f=hi(...s,e.pts[u],e.pts[(u+1)%r]).d*w.vp.k;f<d&&(d=f,h=u)}if(h>=0){w.sel={k:"wall",i:h},w.open=!0,ue();return}}w.sel&&(w.sel=null,ue())}}}function fM(n,t,e){let i=null,s=e;for(let r of t.items)if(r.t==="trin"||r.t==="tron"){let a=hi(...n,[r.x1,r.y1],[r.x2,r.y2]);a.d<s&&(s=a.d,i=a.q)}return i||n}function zm(n){let t=n.pts.length;n.windows=n.windows.filter(e=>e.wall<t);for(let e of n.windows){let i=ke(n.pts,e.wall);e.w=le(Math.min(e.w,Math.max(20,i))),e.off=le(Math.max(0,Math.min(e.off,i-e.w)))}n.windows=n.windows.filter(e=>ke(n.pts,e.wall)>=20)}function th(n,t){n.pts=t.map(e=>[Math.round(e[0]*100)/100,Math.round(e[1]*100)/100]),zm(n)}function pd(n,t){n.pts=fh(t),n.windows=[],n.diags=[];let e=Gs(n.pts),i=0;for(let s of n.variants)s.items=s.items.filter(r=>{let a=je[r.t].lin?Ge(n.pts,r.x1,r.y1)&&Ge(n.pts,r.x2,r.y2):Ge(n.pts,r.x,r.y);return a||i++,a});i&&$t(`Вне нового контура осталось предметов: ${i}. Они убраны, вернуть можно стрелкой отмены`)}function pM(){if(w.draft.pts.map(t=>Je(...t)).some(t=>t[0]<10||t[1]<60||t[0]>w.pw-10||t[1]>w.ph-60)){let t=w.draft.pts.concat(Qt().pts);w.vp=Kr(t,w.pw,w.ph,[90,55,80,55])}}var Vs=null;function Hr(n){if(!Vs)return;let t=Vs;Vs=null,w.prev=null,t.el.remove(),n&&t.dirty?t.done(Cn(t.el.value)):ln()}function Rm(n){let[t,e]=n.split(":"),i=Qt(),s=Le(),r,a,o=()=>null,l,c=i.pts.length,h=()=>{$t("С таким размером контур не сходится"),ln()},d=(f,g)=>Je((f[0]+g[0])/2,(f[1]+g[1])/2);if(t==="wall"){let f=+e;r=ke(i.pts,f),a=d(i.pts[f],i.pts[(f+1)%c]),o=g=>Wr(i.pts,f,g),l=g=>{let x=g>0&&Wr(i.pts,f,g);x?Kt(()=>th(i,x)):h()}}else if(t==="diag"){let f=i.diags[+e];r=en(i.pts[f.a],i.pts[f.b]),a=d(i.pts[f.a],i.pts[f.b]),o=()=>null,l=g=>{let x=g>0&&_o(i.pts,i.diags,+e,g);x?Kt(()=>{th(i,x),f.fixed=g}):$t("С такой диагональю длины стен не сходятся. Проверьте замер")}}else if(t==="len"){let f=s.items.find(g=>g.id===e);r=rn(f),a=d([f.x1,f.y1],[f.x2,f.y2]),l=g=>{if(!(g>=5))return ln();Kt(()=>Hm(f,g))}}else if(t==="dim"){let f=us(),g=bh(i.pts,f)[+e];r=g.val,a=d(g.p,g.q),l=x=>{if(!(x>=0))return ln();let p=x-g.val,m={...f};if(md(m,g.sx*p,g.sy*p),!wd(i,m))return $t("Предмет выйдет за стену");Kt(()=>Object.assign(f,m))}}else if(t==="win"){let f=hs(),g=ke(i.pts,f.wall);r=e==="a"?f.off:g-f.off-f.w;let x=wi(i.pts,f),p=i.pts[f.wall],m=i.pts[(f.wall+1)%c];a=e==="a"?d(p,x.a):d(x.b,m),a=[a[0]+x.n[0]*34,a[1]+x.n[1]*34],l=v=>{if(!(v>=0)||v>g-f.w)return $t("Окно не помещается");Kt(()=>{f.off=le(e==="a"?v:g-f.w-v)})}}let u=document.createElement("input");u.className="pe",u.inputMode="decimal",u.value=te(r),u.setAttribute("aria-label","Размер, см"),u.style.left=Math.max(42,Math.min(w.pw-42,a[0]))+"px",u.style.top=Math.max(24,Math.min(w.ph-24,a[1]))+"px",Ut(".plan").append(u),Vs={el:u,done:l,dirty:!1},u.oninput=()=>{Vs.dirty=!0;let f=Cn(u.value);w.prev=f>0?o(f):null,ln()},u.onkeydown=f=>{f.stopPropagation(),f.key==="Enter"&&Hr(!0),f.key==="Escape"&&Hr(!1)},u.onblur=()=>Hr(!0),u.focus(),u.select()}var md=(n,t,e)=>{je[n.t].lin?(n.x1=le(n.x1+t),n.x2=le(n.x2+t),n.y1=le(n.y1+e),n.y2=le(n.y2+e)):(n.x=le(n.x+t),n.y=le(n.y+e))},wd=(n,t)=>je[t.t].lin?Ge(n.pts,(t.x1+t.x2)/2,(t.y1+t.y2)/2):Ge(n.pts,t.x,t.y),Hm=(n,t)=>{let e=rn(n);n.x2=le(n.x1+(n.x2-n.x1)*t/e),n.y2=le(n.y1+(n.y2-n.y1)*t/e)},Hi=(n,t,e)=>`<div class="seg w">${e.map(i=>`<button class="${i[0]===t?"on":""}" data-a="${n}" data-v="${i[0]}">${i[1]}</button>`).join("")}</div>`,Fe=(n,t,e,i="")=>`<label class="f"><span>${n}</span><input inputmode="decimal" data-c="${t}" value="${e}" ${i}></label>`,Mi=(n,t)=>`<div class="st"><b>${n}</b><span>${t}</span></div>`,Cm="";function eh(){let n=Ut(".pc");if(!n)return;let t=w.tab+(w.sel?w.sel.k+(w.sel.id||w.sel.i):"")+!!w.draft,e=t===Cm?n.scrollTop:0;Cm=t;let i=w.draft?.walk?gM():w.sel&&w.tab!=="show"&&w.tab!=="kp"?w.sel.k==="wall"?_M():w.sel.k==="win"?xM():vM():{meas:rh,light:Xm,show:yM,kp:MM,par:gd}[w.tab]();n.innerHTML=i,n.scrollTop=e}function Vm(){let n=Qt(),t=Le(),e=Jr(n,t),i=Bt.rooms.map(s=>Jr(s,Vr(s)));return`<div class="box"><span class="cap">Полотно: сколько уйдет</span>${Hi("mat",t.mat||"pvc",Object.entries(bo))}${e.fab?"":Hi("tex",t.tex,Object.entries(Wi))}<b class="big">${Pn(e.len)} пог. м от рулона ${te(e.roll)} м = ${Pn(e.buy)} м²</b><p class="mu">Потолок ${Pn(sn(n.pts))} м² · раскрой ${Pn(e.a)} × ${Pn(e.c)} м · обрезки ${Pn(e.waste)} м²</p>${e.seam?`<p class="err">Нужен шов: полос ${e.strips}</p>`:'<p class="mu">Без шва</p>'}
 <div class="g2">${e.fab?`<div class="f"><span>Запас на сторону</span><output>${$r} см</output></div>`:Fe(`Усадка: ${Wi[t.tex].toLowerCase()}, %`,"shrink",e.sh)}<label class="f"><span>Рулон</span><select data-c="roll"><option value="0">Подобрать сам</option>${yo.map(s=>`<option value="${s}" ${t.rw===s?"selected":""}>${te(s)} м</option>`).join("")}</select></label></div>${Bt.rooms.length>1?`<p class="note">Весь объект: потолки ${Pn(qs(Bt))} м², с рулонов уйдет ${Pn(i.reduce((s,r)=>s+r.buy,0))} м².</p>`:""}</div>`}var Gm=!1;Sm().then(n=>Gm=n);function mM(){let n=e=>ki(zi("Замер камерой")+`<div class="mc"><p>${e}</p></div><div class="mf"><button class="b pri" data-x>Понятно</button></div>`,"low");if(!Gm)return n("Этот телефон или браузер не даёт мерить камерой. Нужен Android с Google Chrome и «Сервисами Google для AR». На iPhone в браузере это не работает. Замерьте рулеткой или нарисуйте план пальцем.");let t=Qt();wm(e=>{let i=e.map(s=>[Math.round(s[0]),Math.round(s[1])]);if(!Gi(i))return!1;w.draft=null,w.vp=null,w.sel=null,Kt(()=>pd(t,i)),$t("Комната построена. Проверьте размеры стен")}).catch(e=>n(e?.name==="NotAllowedError"||e?.name==="SecurityError"?"Нет доступа к камере. Разрешите камеру для этого сайта в настройках Chrome и попробуйте ещё раз.":"Камера для замера не запустилась. Проверьте, что установлены и обновлены «Сервисы Google для AR»."))}function rh(){let n=Qt(),t=n.pts,e=w.shape,i=w.sz||={w:400,h:350,a:150,b:120};return`<div class="box"><span class="cap">Комнаты объекта</span><div class="wrap">${Bt.rooms.map(s=>`<button class="pill ${s===n?"on":""}" data-a="room" data-id="${s.id}">${jt(s.name)} <small>${Pn(sn(s.pts))} м²</small></button>`).join("")}<button class="pill add" data-a="roomAdd">+ Комната</button></div><div class="row"><input class="gr" data-c="rname" value="${jt(n.name)}" aria-label="Название комнаты"><button class="b gh" data-a="roomDel" ${Bt.rooms.length<2?"disabled":""}>Удалить</button></div></div>
 ${Vm()}
 <h4>Замер</h4><button class="opt" data-a="ar">${ve(aM)}<span><b>Замерить камерой</b><small>Наведите на углы пола. Примерно: перед раскроем проверьте рулеткой.</small></span></button><button class="opt" data-a="draw">${ve(Re.pen)}<span><b>Набросать план</b><small>Расставьте углы пальцем, соедините контур, потом впишите точные размеры стен.</small></span></button><button class="opt" data-a="walk">${ve(Re.walk)}<span><b>Идти вдоль стен</b><small>Стена за стеной: длина с рулетки и угол поворота.</small></span></button>
 <h4>Комната</h4><div class="g2">${Fe("Высота, см","rh",te(n.h))}<div class="f"><span>Площадь</span><output>${Pn(sn(t))} м²</output></div></div>
 <h4>Стены</h4><table class="walls"><tr><th>№</th><th>Длина, см</th><th>Угол</th></tr>${t.map((s,r)=>`<tr><td>${r+1}</td><td><input inputmode="decimal" data-c="wall" data-i="${r}" value="${te(ke(t,r))}" aria-label="Стена ${r+1}"></td><td>${Math.round(Si(t,(r+1)%t.length))}°</td></tr>`).join("")}</table><p class="note">Быстрее всего менять размер на самом плане: коснитесь числа у стены и увидите новый контур до сохранения.</p><button class="b w" data-a="corners">Переместить углы</button>
 <h4>Окна</h4>${n.windows.map(s=>`<button class="opt ln" data-a="winSel" data-id="${s.id}"><span><b>Стена ${s.wall+1}: окно ${te(s.w)} × ${te(s.h)}</b><small>${s.type==="floor"?"в пол":"подоконник "+te(s.sill)+" см"} · от угла ${te(s.off)} см</small></span><i>›</i></button>`).join("")}<p class="note">Чтобы добавить окно, коснитесь стены на плане. Окна нужны для 3D, на расчёт материалов они не влияют.</p>
 <h4>Проверка по диагонали</h4><p class="mu">Измерьте комнату от угла до угла, чтобы убедиться, что план верный.</p>${n.diags.map((s,r)=>`<div class="row dg"><span class="gr">Угол ${s.a+1} — угол ${s.b+1}</span><input inputmode="decimal" data-c="diag" data-i="${r}" value="${te(en(t[s.a],t[s.b]))}" aria-label="Диагональ"><button class="ib" data-a="dgDel" data-i="${r}" aria-label="Удалить">${ve(Re.trash,16)}</button></div>`).join("")}<button class="b w" data-a="dgAdd" ${t.length<4?"disabled":""}>+ Диагональ</button>
 <h4>Типовая комната</h4>${Hi("shape",e,[["rect","Прямоуг."],["L","Г-образная"],["cut","Скос угла"]])}<div class="g2">${Fe("Ширина, см","sz",i.w,'data-k="w"')}${Fe("Длина, см","sz",i.h,'data-k="h"')}${e==="rect"?"":Fe(e==="L"?"Ширина выреза, см":"Скос по ширине, см","sz",i.a,'data-k="a"')+Fe(e==="L"?"Длина выреза, см":"Скос по длине, см","sz",i.b,'data-k="b"')}</div><button class="b pri w" data-a="build">Построить</button>`}function gM(){let n=w.draft,t=n.pts,e=t.length;return`<h4>Обход стен</h4><p class="mu">Идите по комнате по часовой стрелке. Введите длину стены и куда поворачивать после неё.</p>${t.slice(1).map((i,s)=>`<div class="row dg"><span class="gr">Стена ${s+1}</span><b>${te(en(t[s],t[s+1]))} см</b></div>`).join("")}
 <div class="g2">${Fe(`Стена ${e}, см`,"wl",n.len||"",'id="wl" placeholder="Длина"')}${n.turn==="own"?Fe("Внутренний угол, °","wa",n.ang||135):""}</div><span class="cap">Угол после стены</span>${Hi("turn",n.turn,[["r","90° внутрь"],["l","90° наружу"],["own","Свой угол"]])}<button class="b pri w" data-a="wAdd">Добавить стену</button><div class="g2"><button class="b" data-a="dPop" ${e<2?"disabled":""}>Убрать стену</button><button class="b" data-a="dClose" ${e<3?"disabled":""}>Замкнуть</button></div>${e>1?`<p class="note">До старта ${te(en(t[0],t[e-1]))} см. Последняя стена построится сама при замыкании.</p>`:""}`}function _M(){let n=Qt(),t=w.sel.i,e=n.pts.length;if(t>=e)return w.sel=null,rh();let i=n.windows.filter(s=>s.wall===t);return`<h4>Стена ${t+1}</h4><div class="g2">${Mi(te(ke(n.pts,t)),"см длина")}${Mi(te(n.h),"см высота")}${Mi(i.length,"проёмов")}${Mi(Math.round(Si(n.pts,(t+1)%e))+"°","угол "+((t+1)%e+1))}</div><p class="mu">От угла ${t+1} до угла ${(t+1)%e+1}.</p>${i.map(s=>`<button class="opt ln" data-a="winSel" data-id="${s.id}"><span><b>Окно ${te(s.w)} × ${te(s.h)}</b><small>от угла ${te(s.off)} см</small></span><i>›</i></button>`).join("")||'<p class="mu">Окон на этой стене нет.</p>'}<div class="g2"><button class="b pri" data-a="winAdd" data-v="norm">Поставить окно</button><button class="b" data-a="winAdd" data-v="floor">Окно в пол</button></div><p class="note">Длина меняется касанием числа на плане.</p><button class="b w" data-a="desel">Готово</button>`}function xM(){let n=Qt(),t=hs();if(!t)return w.sel=null,rh();let e=ke(n.pts,t.wall),i=n.pts.length;return`<h4>Окно · стена ${t.wall+1}</h4>${Hi("wtype",t.type,[["norm","Обычное"],["floor","В пол"]])}<div class="g2">${Fe("Ширина, см","win",te(t.w),'data-k="w"')}${Fe("Высота, см","win",te(t.h),'data-k="h"')}${Fe("Подоконник от пола, см","win",te(t.sill),'data-k="sill"')}${Fe(`От угла ${t.wall+1}, см`,"win",te(t.off),'data-k="off"')}</div><p class="mu">До угла ${(t.wall+1)%i+1}: ${te(e-t.off-t.w)} см · стена ${te(e)} см · до потолка ${te(n.h-t.sill-t.h)} см</p><div class="wrap"><button class="b" data-a="winMid">По центру стены</button><button class="b" data-a="winMore">+ Ещё окно</button><button class="b redt" data-a="selDel">Удалить</button></div><p class="note">Окно можно тянуть вдоль стены. Цветные числа — расстояния до углов, коснитесь числа, чтобы вписать своё.</p>`}function vM(){let n=us();if(!n)return w.sel=null,({meas:rh,light:Xm,par:gd}[w.tab]||gd)();let t=je[n.t],e=Qt(),i=Qe(e.pts),s=`<h4>${jt(Ys(n))}</h4>`;if(t.lin){let r=(Math.atan2(n.y2-n.y1,n.x2-n.x1)*180/Math.PI+360)%180;s+=`<div class="g2">${Fe("Длина, см","it",te(rn(n)),'data-k="len"')}${Fe("Угол, °","it",te(r),'data-k="ang"')}</div>${t.wm?`<div class="g2">${Mi(te($i(n)),"Вт")}${Mi(t.wm,"Вт/м")}</div>`:""}<p class="note">Тяните за кружки на концах, чтобы менять длину и угол. Концы линий прилипают друг к другу.</p>`}else s+=`<div class="g2">${Fe("От левого края, см","it",te(n.x-i.x0),'data-k="x"')}${Fe("От верхнего края, см","it",te(n.y-i.y0),'data-k="y"')}${t.size?Fe(n.t==="panel"?"Сторона, см":"Диаметр, см","it",te(n.d||t.d),'data-k="d"'):""}${t.w?Fe("Мощность, Вт","it",te($i(n)),'data-k="w"'):""}${Fe("Поворот, °","it",te(n.r||0),'data-k="r"')}</div><p class="note">Цветные числа на плане — расстояния до стен. Коснитесь числа, чтобы вписать своё.</p>`;return s+'<div class="wrap"><button class="b" data-a="selDup">Дублировать</button><button class="b redt" data-a="selDel">Удалить</button><button class="b" data-a="desel">Готово</button></div>'}var Wm=(n="vSel")=>`<div class="wrap">${Qt().variants.map(t=>`<button class="pill ${t===Le()?"on":""}" data-a="${n}" data-id="${t.id}">${jt(t.name)}</button>`).join("")}</div>`;function $m(){let n=w.find.toLowerCase().trim();return vo.map(([t,e])=>{let i=e.filter(s=>!n||(s.n+" "+t+" "+s.s).toLowerCase().includes(n));return i.length?`<span class="cap">${t}</span>`+i.map(s=>`<button class="opt it" data-a="add" data-v="${s.t}">${$d(s.t)}<span><b>${s.n}</b><small>${s.s}</small></span></button>`).join(""):""}).join("")||'<p class="mu">Ничего не нашлось.</p>'}function Xm(){let n=Qt(),t=Le(),e=w.grid;return`<div class="box"><span class="cap">Варианты освещения · ${jt(n.name)}</span>${Wm()}<div class="row"><input class="gr" data-c="vname" value="${jt(t.name)}" aria-label="Название варианта"><button class="b gh" data-a="vDel" ${n.variants.length<2?"disabled":""}>Удалить</button></div><button class="b pri w" data-a="vAdd">Скопировать в новый вариант</button><p class="mu">Комната у вариантов одна, а светильники, полотно, профиль и цену можно менять в каждом.</p></div>
 <input type="search" class="w" placeholder="Найти светильник или карниз" data-i="find" value="${jt(w.find)}" aria-label="Поиск по каталогу"><div class="cat">${$m()}</div>
 <h4>Расставить сеткой</h4><div class="box"><label class="f"><span>Светильник</span><select data-c="gr" data-k="t">${["gx53","surf","mr16","dbl","pend","panel"].map(i=>`<option value="${i}" ${e.t===i?"selected":""}>${je[i].n}</option>`).join("")}</select></label><div class="g3">${Fe("Рядов","gr",e.r,'data-k="r"')}${Fe("В ряду","gr",e.c,'data-k="c"')}${Fe("От стен, см","gr",e.o,'data-k="o"')}</div><button class="b pri w" data-a="grid">Расставить</button></div>`}function yM(){return`<h4>Показ клиенту</h4><p class="mu">Переключайте варианты при клиенте: ракурс и свет остаются прежними, видна только разница.</p>${Bt.rooms.length>1?`<span class="cap">Комната</span><div class="wrap">${Bt.rooms.map(n=>`<button class="pill ${n===Qt()?"on":""}" data-a="room" data-id="${n.id}">${jt(n.name)}</button>`).join("")}</div>`:""}<span class="cap">Вариант</span>${Wm()}<span class="cap">Время суток</span>${Hi("day",w.day,[["day","День"],["eve","Вечер"]])}<button class="b pri w" data-a="toKp">Перейти к КП</button>`}var ah=n=>n.rooms.map(t=>[t,t.variants.filter(e=>e.offer)]);function qm(n){let t=[];if(n.mode==="all")return n.total>0?t:["Не указана цена за объект"];for(let[e,i]of ah(n))for(let s of i)s.price>0||t.push(`${e.name} — ${s.name}`);return t}function bM(n){if(n.mode==="all")return n.total;let t=0;for(let e of n.rooms){let i=e.variants.find(s=>s.id===e.choice);if(!i)return null;t+=i.price||0}return t}function MM(){let n=Bt,t=qm(n),e=bM(n),i=n.mode==="all";return`<h4>Предложение клиенту</h4>${Hi("mode",n.mode,[["rooms","По комнатам"],["all","За весь объект"]])}<p class="mu">${i?"Одна цена за весь объект. Отметьте, какие варианты показать клиенту.":"Впишите цену для каждого варианта. В каждой комнате клиент остановится на одном."}</p>${i?Fe("Цена за объект, ₸","total",n.total?cs(n.total):"",'placeholder="Цена, ₸"'):""}
 ${n.rooms.map(s=>`<span class="cap">${jt(s.name)} · ${Pn(sn(s.pts))} м²</span>${s.variants.map(r=>`<div class="box"><div class="row"><label class="ck gr"><input type="checkbox" data-c="offer" data-r="${s.id}" data-id="${r.id}" ${r.offer?"checked":""}> ${jt(r.name)}</label><button class="lnk" data-a="vOpen" data-r="${s.id}" data-id="${r.id}">Открыть</button></div><div class="row">${i?'<span class="gr"></span>':`<input class="gr" inputmode="numeric" data-c="price" data-r="${s.id}" data-id="${r.id}" placeholder="Цена, ₸" aria-label="Цена" value="${r.price?cs(r.price):""}">`}<button class="b ${s.choice===r.id?"grn":""}" data-a="choice" data-r="${s.id}" data-id="${r.id}">${s.choice===r.id?"✓ Выбран":"Выбор клиента"}</button></div>${!i&&r.offer&&!r.price?'<p class="err">Впишите цену, иначе КП не отправить</p>':""}</div>`).join("")}`).join("")}
 <div class="note tot"><b>Итог по выбору клиента</b><b>${e==null?"—":cs(e)+" ₸"}</b></div><p class="mu">Отметьте, на чём остановился клиент: по этим вариантам посчитаются сумма и материалы.</p>
 <h4>Отправка</h4>${t.length?`<p class="err">${i?t[0]:"Без цены: "+jt(t.join("; "))}.</p>`:""}<div class="g2"><label class="f"><span>Клиент</span><input data-c="client" value="${jt(n.client)}" placeholder="Имя"></label><label class="f"><span>Телефон клиента</span><input type="tel" data-c="phone" value="${jt(n.phone)}" placeholder="+7 ..."></label></div><div class="g21"><button class="b pri" data-a="prevKp">Предпросмотр КП</button><button class="b" data-a="pdf">PDF</button></div><div class="g2"><button class="b" data-a="link">Ссылка для клиента</button><button class="b grn" data-a="waKp">Отправить в WhatsApp</button></div>
 <details ${w.meOpen?"open":""}><summary>Ваши данные в КП</summary><label class="f"><span>Имя или компания</span><input data-c="me" data-k="name" value="${jt(Nt.me.name)}"></label><label class="f"><span>Ваш WhatsApp</span><input type="tel" data-c="me" data-k="phone" value="${jt(Nt.me.phone)}" placeholder="+7 ..."></label><label class="f"><span>Примечание: гарантия, сроки</span><textarea data-c="me" data-k="note" rows="2">${jt(Nt.me.note)}</textarea></label></details>
 <h4>Закупка</h4><p class="mu">Список материалов для магазина, без цен, по выбранным вариантам.</p><div class="g2"><button class="b pri" data-a="bom">Ведомость закупки</button><button class="b" data-a="csv">CSV для Excel</button></div>`}function gd(){let n=Qt(),t=Le();return`<h4>Полотно</h4>${t.mat==="fab"?Hi("tex",t.tex,Object.entries(Wi)):""}<span class="cap">Цвет: ${Zr(t.color)}</span><div class="wrap sw">${$s.map(e=>`<button class="${t.color===e[1]?"on":""}" style="--c:${e[1]}" data-a="color" data-v="${e[1]}" aria-label="${e[0]}"></button>`).join("")}<label class="own ${$s.some(e=>e[1]===t.color)?"":"on"}" ${$s.some(e=>e[1]===t.color)?"":`style="--c:${t.color}"`}>+<input type="color" data-c="own" value="${t.color}" aria-label="Свой цвет"></label></div>
 <h4>Профиль по периметру</h4>${Hi("prof",t.prof,Object.entries(Xs))}<h4>Сводка</h4><div class="g2">${Mi(Pn(sn(n.pts)),"м² потолка")}${Mi(Pn(xs(n.pts)),"м периметра")}${Mi(n.pts.length,"углов")}${Mi(Math.round(xh(n,t)),"Вт света")}</div>${Vm()}<button class="b pri w" data-a="bom">Ведомость закупки</button><p class="note">Чтобы настроить светильник или карниз, коснитесь его на плане.</p>`}var Ed=()=>{let n=w.draft;n.pts.length>(n.walk?1:0)&&(n.pts.pop(),n.heads?.pop(),n.walk&&(n.head=n.heads[n.heads.length-1]??0)),ue()},_d=n=>{let t=Bt.rooms.find(e=>e.id===n.r);return[t,t.variants.find(e=>e.id===n.id)]},ps={acc(){on.account()},install(){on.install()},theme(){Nt.theme=Kc()==="dark"?"light":"dark",on.theme(Nt.theme),$n.set(Nt),bd(),Jn.innerHTML="",bi()},home(){w.sel=null,w.draft=null,$n.set(Nt),Jn.innerHTML="",bi()},edit:n=>Tm(n.id),new(){let n=new Date,t="Объект "+String(n.getDate()).padStart(2,"0")+"."+String(n.getMonth()+1).padStart(2,"0"),e=t,i=2;for(;Nt.projects.some(r=>r.name===e);)e=t+" ("+i+++")";let s=Yr(e);Nt.projects.push(s),$n.set(Nt),Tm(s.id,!0)},look(n){Lm(Nt.projects.find(t=>t.id===n.id))},dup(n){let t=JSON.parse(JSON.stringify(Nt.projects.find(e=>e.id===n.id)));t.id=Un(),t.name+=" (копия)",t.updated=Date.now(),Nt.projects.push(t),$n.set(Nt),bi(),$t("Копия создана")},del(n){let t=Nt.projects.find(e=>e.id===n.id);Yc(`Удалить «${jt(t.name)}»?`,"Удалить",()=>{Nt.projects=Nt.projects.filter(e=>e!==t),$n.set(Nt),bi()})},backup(){zr(new Blob([JSON.stringify({app:"potolok",v:1,projects:Nt.projects,me:Nt.me})],{type:"application/json"}),`Потолки — копия ${fs(Date.now())}.json`),Nt.backup=Date.now(),$n.set(Nt),Bt||bi()},imp(){let n=document.createElement("input");n.type="file",n.accept=".json,application/json",n.onchange=async()=>{try{let t=JSON.parse(await n.files[0].text()),e=t.projects||(t.rooms?[t]:null);if(!e||!e.every(Td))throw 0;for(let i of e){let s=JSON.parse(JSON.stringify(i));(Nt.projects.some(r=>r.id===s.id)||on.on)&&(s.id=Un()),Nt.projects.push(s)}t.me&&!Nt.me.name&&(Nt.me={name:"",phone:"",note:"",...t.me}),$n.set(Nt),bi(),$t("Загружено проектов: "+e.length)}catch{$t("Не получилось прочитать файл. Нужен файл копии .json")}},n.click()},undo:Um,view(n){w.view=n.v,w.auto=!1,w.vp=null,ue()},tog(){w.open=!w.open,w.view!=="3d"&&(w.vp=null),ue()},tab(n){let t=n.v;if(w.draft=null,w.dg=null,t===w.tab&&w.open&&!w.sel&&innerWidth<900){w.open=!1,ue();return}t==="par"&&w.sel||(w.sel=null);let i=w.tab;w.tab=t,w.open=!0,t==="show"?w.view!=="3d"&&(w.auto=w.view,w.view="3d"):i==="show"&&w.auto&&t!=="par"&&(w.view=w.auto,w.auto=!1),w.vp=null,ue()},snap(){w.snap=!w.snap,ue()},zi:()=>Zc(1.25),zo:()=>Zc(.8),fit(){w.vp=null,ln()},room(n){w.room=n.id,w.sel=null,w.vp=null,ue()},roomAdd(){Kt(()=>{let n=Bt.rooms.length+1;for(;Bt.rooms.some(e=>e.name==="Комната "+n);)n++;let t=So("Комната "+n);Bt.rooms.push(t),w.room=t.id,w.sel=null,w.vp=null})},roomDel(){Yc(`Удалить «${jt(Qt().name)}»?`,"Удалить",()=>Kt(()=>{Bt.rooms=Bt.rooms.filter(n=>n!==Qt()),w.room=Bt.rooms[0].id,w.vp=null}))},draw(){if(w.draft={pts:[]},w.sel=null,w.open=innerWidth>=900,w.view==="3d"&&(w.view="2d"),innerWidth<900&&(w.view="2d"),w.vp=null,ue(),w.vp){let n=[w.pw/2,w.ph/2];Zc(.72,n)}$t("Нажимайте на план, чтобы ставить углы")},ar:mM,walk(){w.draft={walk:1,pts:[[0,0]],heads:[0],head:0,turn:"r"},w.sel=null,w.open=!0,w.view==="3d"&&(w.view="2d"),w.vp=null,ue(),Ut("#wl")?.focus()},turn(n){w.draft.len=Ut("#wl")?.value,w.draft.turn=n.v,eh()},wAdd(){let n=w.draft,t=Cn(Ut("#wl").value),e=n.turn==="r"?90:n.turn==="l"?270:Cn(Ut("[data-c=wa]").value);if(!(t>=5))return $t("Введите длину стены");if(!(e>5&&e<355))return $t("Угол от 5 до 355°");let i=n.pts[n.pts.length-1],s=n.head*Math.PI/180;n.pts.push([le(i[0]+Math.cos(s)*t),le(i[1]+Math.sin(s)*t)]),n.head+=180-e,n.heads.push(n.head),n.len="",n.ang=e;let r=Qe(n.pts),a=innerWidth<900;w.vp=Kr([[r.x0-60,r.y0-60],[r.x1+60,r.y1+60]],w.pw,a?w.ph*.42:w.ph,[60,50,20,50]),ue(),Ut("#wl")?.focus()},dPop:Ed,dMove(){w.draft.move=!w.draft.move,ue(),w.draft.move&&$t("Перетаскивайте точки")},dCancel(){w.draft=null,w.vp=null,ue()},dClose(){let n=w.draft.pts;if(n.length>3&&en(n[0],n[n.length-1])<3&&(n=n.slice(0,-1)),n.length<3)return $t("Нужно хотя бы три точки");if(!Gi(n))return $t("Стены пересекаются. Поправьте точки");let t=Qe(n);w.draft=null,w.vp=null,w.open=innerWidth>=900,Kt(()=>pd(Qt(),n)),$t("Комната построена. Коснитесь числа, чтобы уточнить стену")},corners(){w.sel=null,w.open=innerWidth>=900,w.vp=null,w.view==="3d"&&(w.view="2d"),ue(),$t("Тяните углы на плане")},shape(n){w.shape=n.v,eh()},build(){let n=w.sz,t=w.shape;if(!(n.w>=30&&n.h>=30))return $t("Размеры слишком маленькие");if(t!=="rect"&&!(n.a>0&&n.b>0&&n.a<n.w&&n.b<n.h))return $t(t==="L"?"Вырез должен быть меньше комнаты":"Скос должен быть меньше комнаты");w.vp=null,Kt(()=>pd(Qt(),mh[t](n.w,n.h,n.a,n.b)))},dgAdd(){w.dg={a:null},w.open=innerWidth>=900,w.vp=null,w.view==="3d"&&(w.view="2d"),ue(),$t("Нажмите на первый угол")},dgDel(n){Kt(()=>Qt().diags.splice(+n.i,1))},winSel(n){w.sel={k:"win",id:n.id},ue()},winAdd(n){Pm(w.sel.i,n.v)},winMore(){let n=hs();Pm(n.wall,n.type,n)},winMid(){let n=hs();Kt(()=>{n.off=le((ke(Qt().pts,n.wall)-n.w)/2)})},wtype(n){let t=hs(),e=Qt().h;Kt(()=>{t.type=n.v,n.v==="floor"?(t.sill=0,t.h=Math.min(240,e-10)):(t.sill=90,t.h=Math.min(140,e-100))})},desel(){w.sel=null,ue()},selDel(){let n=w.sel;!n||n.k==="wall"||Kt(()=>{n.k==="win"?Qt().windows=Qt().windows.filter(t=>t.id!==n.id):Le().items=Le().items.filter(t=>t.id!==n.id),w.sel=null})},selRot(){let n=us();Kt(()=>{if(je[n.t].lin){let t=(n.x1+n.x2)/2,e=(n.y1+n.y2)/2,i=n.x1-t,s=n.y1-e;n.x1=le(t-s),n.y1=le(e+i),n.x2=le(t+s),n.y2=le(e-i)}else n.r=((n.r||0)+45)%360})},selDup(){let n=us(),t={...n,id:Un()};md(t,30,30),wd(Qt(),t)||md(t,-60,-60),Kt(()=>{Le().items.push(t),w.sel={k:"item",id:t.id}})},add(n){let t=je[n.v],e=Qt(),i=Le(),s=Gs(e.pts).map(Math.round),r={id:Un(),t:t.t};if(t.lin){let a=Math.min(100,Math.round(Qe(e.pts).w/2));for(Object.assign(r,{x1:s[0]-a/2,y1:s[1],x2:s[0]+a/2,y2:s[1]});i.items.some(o=>je[o.t].lin&&Math.abs(o.y1-r.y1)<8&&Math.abs(o.y2-r.y2)<8&&Math.abs(o.x1-r.x1)<8)&&Ge(e.pts,s[0],r.y1+20);)r.y1+=20,r.y2+=20}else{let a=[...s];if(t.t==="trl"){let o=i.items.filter(l=>l.t==="trin"||l.t==="tron").pop();if(o){let l=i.items.filter(h=>h.t==="trl").length,c=(l*.27+.2)%1;a=[o.x1+(o.x2-o.x1)*c,o.y1+(o.y2-o.y1)*c]}else $t("Сначала поставьте трек — светильник сам к нему прилипнет")}for(let o=0;o<20&&t.t!=="trl"&&i.items.some(l=>!je[l.t].lin&&Math.hypot(l.x-a[0],l.y-a[1])<12);o++)a=Ge(e.pts,a[0]+30,a[1])?[a[0]+30,a[1]]:[s[0],a[1]+30];Ge(e.pts,...a)||(a=s),Object.assign(r,{x:le(a[0]),y:le(a[1]),r:0})}w.sel={k:"item",id:r.id},innerWidth<900&&(w.open=!1,w.vp=null),Kt(()=>i.items.push(r)),(t.t!=="trl"||i.items.some(a=>a.t[0]==="t"&&je[a.t].lin))&&$t(t.n+": на плане, сдвиньте куда нужно")},grid(){let n=w.grid,t=Qt(),e=Math.round(n.r),i=Math.round(n.c);if(!(e>0&&i>0&&e<=30&&i<=30&&n.o>=0))return $t("Проверьте числа: рядов и светильников от 1 до 30");let s=Qe(t.pts);if(i>1&&n.o*2>=s.w||e>1&&n.o*2>=s.h)return $t("Отступ от стен слишком большой");let r=jr(t.pts,n.t,e,i,+n.o,Ge);if(!r.length)return $t("Сетка не попала в комнату");innerWidth<900&&(w.open=!1),w.vp=null,w.sel=null,Kt(()=>Le().items.push(...r)),$t("Расставлено: "+r.length+" шт")},vSel(n){Qt().active=n.id,w.sel=null,ds(),ue()},vAdd(){Kt(()=>{let n=Qt(),t=JSON.parse(JSON.stringify(Le()));t.id=Un(),t.items.forEach(i=>i.id=Un());let e=n.variants.length+1;for(;n.variants.some(i=>i.name==="Вариант "+e);)e++;t.name="Вариант "+e,t.price=0,t.offer=!0,n.variants.push(t),n.active=t.id,w.sel=null}),$t("Вариант создан — меняйте свет, старый не изменится")},vDel(){let n=Qt(),t=Le();Yc(`Удалить «${jt(t.name)}»?`,"Удалить",()=>Kt(()=>{n.variants=n.variants.filter(e=>e!==t),n.active=n.variants[0].id,n.choice===t.id&&(n.choice=null)}))},vOpen(n){w.room=n.r,Qt().active=n.id,w.tab="light",w.sel=null,w.vp=null,w.open=!0,ds(),ue()},day(n){w.day=n.v,ue()},cam(n){w.cam=n.v,ue(),tn?.preset(n.v)},grp(n){w.off.has(n.v)?w.off.delete(n.v):w.off.add(n.v),Om()},toKp:()=>ps.tab({v:"kp"}),tex(n){Kt(()=>{Le().tex=n.v})},prof(n){Kt(()=>{Le().prof=n.v})},color(n){Kt(()=>{Le().color=n.v})},mat(n){Kt(()=>{Le().mat=n.v})},mode(n){Kt(()=>{Bt.mode=n.v})},choice(n){let[t,e]=_d(n);Kt(()=>{t.choice=t.choice===e.id?null:e.id})},prevKp:()=>Lm(Bt),pdf:()=>ch(Bt,Nt.me),link:()=>Km(Bt),waKp:()=>SM(Bt),bom:()=>wM(Bt),csv:()=>Rd(Bt),exp:EM},Td=n=>n&&typeof n.name=="string"&&Array.isArray(n.rooms)&&n.rooms.length&&n.rooms.every(t=>Array.isArray(t.pts)&&t.pts.length>2&&t.pts.every(e=>Array.isArray(e)&&e.every(Number.isFinite))&&Array.isArray(t.variants)&&t.variants.length&&t.variants.every(e=>Array.isArray(e.items)&&e.items.every(i=>je[i.t])&&/^#[0-9a-f]{6}$/i.test(e.color)&&Xs[e.prof]&&Wi[e.tex])&&Array.isArray(t.windows)&&t.windows.every(e=>[e.wall,e.w,e.h,e.off,e.sill].every(Number.isFinite)&&e.wall<t.pts.length)&&Array.isArray(t.diags));function Pm(n,t,e){let i=Qt(),s=ke(i.pts,n),r=i.windows.filter(f=>f.wall===n).sort((f,g)=>f.off-g.off),a=e?.w||(t==="floor"?180:140),o=[],l=0;for(let f of r)o.push([l,f.off]),l=f.off+f.w;o.push([l,s]);let c=o.sort((f,g)=>g[1]-g[0]-(f[1]-f[0]))[0],h=c[1]-c[0];if(h<40)return $t("На этой стене нет места для окна");a=Math.min(a,Math.floor(h*(r.length?.8:.9)));let d=t==="floor"?Math.min(240,i.h-10):Math.min(140,i.h-100),u={id:Un(),wall:n,type:t,w:a,h:e?.h||d,sill:e?.sill??(t==="floor"?0:90),off:le(c[0]+(h-a)/2)};w.sel={k:"win",id:u.id},Kt(()=>i.windows.push(u)),$t("Окно на стене. Сдвиньте его или впишите размеры")}var Im={sort(n){w.sort=n,bi()},pname(n){n.trim()?Kt(()=>{Bt.name=n.trim()}):ue()},step(n){w.step=+n},rname(n){Kt(()=>{Qt().name=n.trim()||"Комната"})},rh(n){let t=Cn(n);if(!(t>=150&&t<=1e3))return $t("Высота от 150 до 1000 см"),li();Kt(()=>{let e=Qt();e.h=t;for(let i of e.windows)i.h=Math.min(i.h,t-5),i.sill=Math.max(0,Math.min(i.sill,t-5-i.h))})},wall(n,t){let e=Qt(),i=Cn(n),s=i>0&&Wr(e.pts,+t.i,i);if(!s)return $t("С таким размером контур не сходится"),li();Kt(()=>th(e,s))},diag(n,t){let e=Qt(),i=Cn(n),s=i>0&&_o(e.pts,e.diags,+t.i,i);if(!s)return $t("С такой диагональю длины стен не сходятся. Проверьте замер"),li();Kt(()=>{th(e,s),e.diags[+t.i].fixed=i})},sz(n,t){let e=Cn(n);e>0?w.sz[t.k]=e:li()},wl(n){w.draft&&(w.draft.len=n)},wa(n){w.draft&&(w.draft.ang=Cn(n))},win(n,t){let e=hs(),i=Qt(),s=ke(i.pts,e.wall),r=Cn(n),a={...e,[t.k]:r};if(!(r>=0)||a.w<20||a.h<20||a.sill+a.h>i.h||a.w>s)return $t("Окно не помещается на стене"),li();if(t.k==="off"&&r>s-a.w)return $t("Окно выйдет за угол"),li();a.off=Math.max(0,Math.min(a.off,s-a.w)),Kt(()=>Object.assign(e,a))},it(n,t){let e=us(),i=Qt(),s=Qe(i.pts),r=Cn(n),a={...e};if(!isFinite(r))return li();switch(t.k){case"len":if(r<5)return li();Hm(a,r);break;case"ang":{let o=rn(e)/2,l=(e.x1+e.x2)/2,c=(e.y1+e.y2)/2,h=r*Math.PI/180;a.x1=le(l-Math.cos(h)*o),a.y1=le(c-Math.sin(h)*o),a.x2=le(l+Math.cos(h)*o),a.y2=le(c+Math.sin(h)*o);break}case"x":a.x=r+s.x0;break;case"y":a.y=r+s.y0;break;case"d":if(r<10||r>300)return li();a.d=r;break;case"w":if(r<0)return li();a.w=r;break;case"r":a.r=r}if(!wd(i,a))return $t("Предмет выйдет за стену"),li();Kt(()=>Object.assign(e,a))},vname(n){Kt(()=>{Le().name=n.trim()||"Вариант"})},gr(n,t){w.grid[t.k]=t.k==="t"?n:Cn(n)},own(n){Kt(()=>{Le().color=n})},roll(n){Kt(()=>{Le().rw=+n||void 0})},shrink(n){Nt.me.shrink={...Nt.me.shrink,[Le().tex]:Math.max(0,Math.min(20,Cn(n)||0))},ds(),ue()},total(n){Kt(()=>{Bt.total=Cn(n)||0})},price(n,t){let[,e]=_d(t);Kt(()=>{e.price=Math.max(0,Cn(n)||0)})},offer(n,t,e){let[,i]=_d(t);Kt(()=>{i.offer=e.checked})},client(n){Kt(()=>{Bt.client=n.trim()})},phone(n){Kt(()=>{Bt.phone=n.trim()})},me(n,t){Nt.me[t.k]=n.trim(),w.meOpen=!0,ds()}},li=()=>setTimeout(eh,30);Jn.addEventListener("click",n=>{let t=n.target.closest("[data-a]");t&&!t.disabled&&ps[t.dataset.a]?.(t.dataset,t)});var oh=0;addEventListener("pointerdown",()=>oh=1,!0);addEventListener("pointerup",()=>setTimeout(()=>oh=0,0),!0);addEventListener("pointercancel",()=>oh=0,!0);Jn.addEventListener("change",n=>{let t=n.target.closest("[data-c]");if(!t)return;let e=t.value,i={...t.dataset},s=Bt,r=()=>{if(oh)return setTimeout(r,40);Bt===s&&(Bt||i.c==="sort")&&Im[i.c]?.(e,i,t)};if(["sz","wl","wa","gr","me","step"].includes(i.c))Im[i.c](e,i,t);else if(t.type==="checkbox"||t.tagName==="SELECT"||t.type==="color")r();else{let a=function(){xd.delete(a)&&r()};xd.add(a),setTimeout(a,70)}});var xd=new Set;Jn.addEventListener("click",()=>{for(let n of[...xd])n()},!0);Jn.addEventListener("input",n=>{let t=n.target.dataset.i;t==="q"?(w.q=n.target.value,bi()):t==="find"&&(w.find=n.target.value,Ut(".cat").innerHTML=$m())});Jn.addEventListener("keydown",n=>{n.key==="Enter"&&n.target.tagName==="INPUT"&&n.target.dataset.c&&(n.target.id==="wl"?ps.wAdd():n.target.blur())});function Lm(n){let t=ki(zi("Предложение глазами клиента",'<button class="b" data-pdf>PDF</button><button class="b" data-link>Ссылка</button>')+'<div class="kp"></div>',"full");Ym(Ut(".kp",t),{p:n,me:Nt.me,date:Date.now()}),Ut("[data-pdf]",t).onclick=()=>ch(n,Nt.me),Ut("[data-link]",t).onclick=()=>Km(n),t.onclose=()=>ze?.el.remove()}function Ym(n,{p:t,me:e,date:i}){let s={day:"day",off:new Set,ch:{}},r=[];for(let[p,m]of ah(t)){let v=m.length?m:[Vr(p)];r.push([p,v]),s.ch[p.id]=v.some(b=>b.id===p.choice)?p.choice:v[0].id}let a=[...new Set(r.flatMap(([,p])=>p.flatMap(wo)))],o=t.mode==="all",l=null,c=0,h=()=>o?t.total:r.reduce((p,[m,v])=>p+(v.find(b=>b.id===s.ch[m.id])?.price||0),0),d=p=>p>0?cs(p)+" ₸":"цена по запросу";n.innerHTML=`<div class="kps"><div class="row brand"><img src="${ih}" alt="Логотип"><p class="who">${jt(e.name)}</p></div><h1>${jt(t.name)}</h1><p class="mu">Коммерческое предложение${t.client?" для "+jt(t.client):""} · ${fs(i)}</p><div class="kpb"><div class="seg"><button data-d="day" class="on">День</button><button data-d="eve">Вечер</button></div><div class="wrap kg"></div></div>
 ${r.map(([p,m])=>`<section class="kr"><h2>${jt(p.name)} <small>${Pn(sn(p.pts))} м² · высота ${te(p.h)} см</small></h2>${m.map(v=>`<div class="kv" data-r="${p.id}" data-v="${v.id}">${m.length>1?`<h3>${jt(v.name)}</h3>`:""}<figure><img alt="3D: ${jt(p.name)}, ${jt(v.name)}"><button class="b spin">${ve(Re.rot,15)} Вращать 3D</button></figure><div class="kpl">${Qr(p,v,420,440)}</div><dl>${Eo(p,v).map(b=>`<div><dt>${jt(b[0])}</dt><dd>${jt(b[1])}</dd></div>`).join("")}</dl><div class="row"><b class="gr big">${o?"":d(v.price)}</b>${m.length>1?'<button class="b pick" data-pick></button>':""}</div></div>`).join("")}</section>`).join("")}
 ${e.note?`<p>${jt(e.note)}</p>`:""}<p class="mu">Итоговая сумма подтверждается после выбора варианта. Комнату в 3D можно крутить и приближать.</p></div><footer class="kf"><div class="gr"><small>Стоимость</small><b class="ks"></b></div><button class="b grn" data-wa>Обсудить в WhatsApp</button></footer>`;let u=()=>{Ut(".ks",n).textContent=d(h()),n.querySelectorAll(".kv").forEach(p=>{let m=s.ch[p.dataset.r]===p.dataset.v,v=Ut("[data-pick]",p);p.classList.toggle("sel",!!v&&m),v&&(v.textContent=m?"✓ Выбран":"Выбрать",v.classList.toggle("grn",m))})},f=p=>{let m=t.rooms.find(v=>v.id===p.dataset.r);return[m,m.variants.find(v=>v.id===p.dataset.v)]},g=async()=>{let p=++c;l=null;try{ze??=new Br}catch{return}ze.el.remove();for(let m of n.querySelectorAll(".kv")){if(await new Promise(y=>setTimeout(y,20)),p!==c||!n.isConnected)return;let[v,b]=f(m);Ut("img",m).src=lh(v,b,s.day,s.off),Ut(".spin",m).hidden=!1}};n.onclick=p=>{let m=p.target.closest("button");if(m){if(m.dataset.d)s.day=m.dataset.d,n.querySelectorAll("[data-d]").forEach(v=>v.classList.toggle("on",v===m)),x(),g();else if(m.dataset.g)s.off.has(m.dataset.g)?s.off.delete(m.dataset.g):s.off.add(m.dataset.g),x(),g();else if(m.classList.contains("spin")&&ze){c++;let v=m.closest(".kv"),b=Ut("figure",v),[y,A]=f(v);n.querySelectorAll(".spin").forEach(E=>E.hidden=E===m),ze.mode=s.day,ze.off=new Set(s.off),ze.view="eye",ze.key=null,ze.set(y,A),b.append(ze.el),ze.w=0,ze.size(b.clientWidth,b.clientHeight)}else if("pick"in m.dataset){let v=m.closest(".kv");s.ch[v.dataset.r]=v.dataset.v,u()}else if("wa"in m.dataset){let v=r.map(([b,y])=>`„${b.name} — ${y.find(A=>A.id===s.ch[b.id]).name}“`);Zm("Сообщение мастеру",e.phone,`Здравствуйте! По объекту „${t.name}“ выбираю ${v.join(", ")}. Когда можем созвониться?`,"Мастер не указал номер. Заполните «Ваши данные в КП».")}}};let x=()=>{Ut(".kg",n).innerHTML=s.day==="eve"?a.map(p=>`<button class="kchip ${s.off.has(p)?"":"on"}" data-g="${p}">${Xr[p]}</button>`).join(""):""};u(),g()}function lh(n,t,e,i=new Set,s=720,r=540){return ze??=new Br,ze.mode=e,ze.off=new Set(i),ze.view="eye",ze.key=null,ze.cam.aspect=s/r,ze.set(n,t),ze.snap(s,r)}function Zm(n,t,e,i){let s=sh(t),r=ki(zi(n)+`<div class="mc"><p class="mu">Проверьте текст и поправьте, если нужно. По кнопке в WhatsApp откроется ${s?"чат с номером +"+s:"выбор чата"}.</p>${!s&&i?`<p class="err">${i}</p>`:""}<textarea rows="6" aria-label="Текст">${jt(e)}</textarea></div><div class="mf"><a class="b grn" data-go target="_blank" rel="noopener">Открыть WhatsApp</a><button class="b" data-x>Отмена</button></div>`,"low"),a=Ut("[data-go]",r),o=Ut("textarea",r),l=()=>{a.href=Fm(t,o.value)};l(),o.oninput=l,a.onclick=()=>setTimeout(()=>r.close(),300)}var Jm=async(n,t)=>new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer());async function Ad(n){let t=JSON.parse(JSON.stringify(n));for(let r of t.rooms){let a=r.variants.filter(o=>o.offer);r.variants=a.length?a:[Vr(r)]}delete t.phone;let e=JSON.stringify({p:t,me:Nt.me,date:Date.now()}),i=await Jm(e,new CompressionStream("deflate-raw")),s="";for(let r of i)s+=String.fromCharCode(r);return location.href.split("#")[0]+"#kp="+btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}var jm=()=>!Md()&&/^https?:$/.test(location.protocol);async function Km(n){if(Md()){ki(zi("Ссылка для клиента")+'<div class="mc"><p>Здесь сайт открыт для просмотра, поэтому ссылку клиенту отсюда не сделать. Она заработает, когда сайт будет размещён в интернете. Пока отправляйте PDF.</p></div><div class="mf"><button class="b" data-x>Понятно</button></div>',"low");return}let t;try{t=await Ad(n)}catch{return $t("Этот браузер не умеет делать ссылку. Отправьте PDF")}let e=ki(zi("Ссылка для клиента")+`<div class="mc"><p class="mu">По ссылке предложение откроется сразу, без входа. В ней сохранено то, что есть сейчас, ${fs(Date.now())}. Если потом что-то поменяете, сделайте новую.</p>${jm()?"":'<p class="err">Сейчас сайт открыт как файл, поэтому ссылка работает только на этом устройстве. Клиенту пока отправляйте PDF. Когда сайт будет в интернете, ссылка заработает у всех.</p>'}<textarea rows="4" readonly aria-label="Ссылка">${jt(t)}</textarea></div><div class="mf"><button class="b pri" data-c1>Скопировать</button><a class="b" target="_blank" rel="noopener" href="${jt(t)}">Открыть</a><button class="b" data-x>Закрыть</button></div>`,"low");Ut("[data-c1]",e).onclick=()=>Sd(t)}async function SM(n){if(qm(n).length)return $t("Сначала укажите цену");let e=`Здравствуйте${n.client?", "+n.client:""}! Коммерческое предложение по объекту „${n.name}“:
`;if(n.mode==="all")e+=`Стоимость: ${cs(n.total)} ₸
`;else for(let[i,s]of ah(n))for(let r of s)e+=`${i.name}, ${r.name}: ${cs(r.price)} ₸
`;if(jm())try{e+=`
3D и план: `+await Ad(n)}catch{}else e+=`
Подробности в PDF.`;Nt.me.name&&(e+=`

`+Nt.me.name),Zm("Сообщение клиенту",n.phone,e,"Телефон клиента не заполнен.")}var Jc=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=n});async function ch(n,t){$t("Готовлю PDF…"),await new Promise(e=>setTimeout(e,60));try{let e=[],r="Manrope,Arial,sans-serif";for(let[a,o]of ah(n))for(let l of o.length?o:[Vr(a)]){let c=document.createElement("canvas");c.width=1240,c.height=1754;let h=c.getContext("2d");h.fillStyle="#fff",h.fillRect(0,0,1240,1754);let d=(v,b,y,A,E=400,_="#14161b",T="left",L)=>{h.font=`${E} ${A}px ${r}`,h.fillStyle=_,h.textAlign=T,h.fillText(v,b,y,L)},u=await Jc(ih);h.save(),h.beginPath(),h.roundRect(70,48,144,144,30),h.clip(),h.drawImage(u,70,48,144,144),h.restore(),d(t.name||"",240,84,26,600,"#a9521c"),t.phone&&d("+"+sh(t.phone),1170,84,24,400,"#666c78","right"),d(n.name,240,136,44,700,"#14161b","left",930),d(`Коммерческое предложение${n.client?" для "+n.client:""} · ${fs(Date.now())}`,240,178,24,400,"#666c78"),d(`${a.name} — ${l.name}`,70,262,34,700,"#14161b","left",700),d(`${Pn(sn(a.pts))} м² · высота ${te(a.h)} см`,1170,262,24,400,"#666c78","right");let f=540,g=405;for(let[v,b]of["day","eve"].entries())try{let y=await Jc(lh(a,l,b,new Set,960,720)),A=70+v*(f+20);h.save(),h.beginPath(),h.roundRect(A,292,f,g,16),h.clip(),h.drawImage(y,A,292,f,g),h.restore(),d(b==="day"?"День":"Вечер",A,730,20,400,"#666c78")}catch{}let x=await Jc("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(Qr(a,l,540,540)));h.strokeStyle="#dfe2e8",h.lineWidth=2,h.beginPath(),h.roundRect(70,760,680,680,16),h.stroke(),h.drawImage(x,80,770,660,660);let p=800,m=Eo(a,l);for(let v of m.slice(0,14))d(v[0],780,p,20,400,"#666c78","left",390),d(v[1],780,p+26,22,600,"#14161b","left",390),p+=45*(m.length>13?1:1.12);n.mode==="all"?(d("Стоимость за весь объект",70,1510,24,400,"#666c78"),d(n.total?cs(n.total)+" ₸":"по запросу",70,1562,46,700)):(d("Стоимость",70,1510,24,400,"#666c78"),d(l.price?cs(l.price)+" ₸":"по запросу",70,1562,46,700)),t.note&&d(t.note.replace(/\n/g," "),70,1622,22,400,"#14161b","left",1100),d("Итоговая сумма подтверждается после выбора варианта.",70,1690,20,400,"#8a8f99"),e.push({url:c.toDataURL("image/jpeg",.9),w:1240,h:1754})}return ze?.el.remove(),zr(im(e),`${Qc(n.name)} — КП.pdf`),$t("PDF готов: страниц "+e.length),e}catch(e){console.error(e),$t("Не получилось собрать PDF: "+e.message)}}function wM(n){let t=To(n),e="",i=ki(zi("Ведомость закупки")+`<div class="mc bom"><p class="mu">Объект: <b>${jt(n.name)}</b> · ${fs(Date.now())}</p>${t.used.map(s=>`<p><b>${jt(s[0])}</b>: ${jt(s[1])}</p>`).join("")}${t.warn.length?`<p class="note err">Клиент ещё не выбрал вариант: ${jt(t.warn.join(", "))}. Пока посчитан открытый вариант. Выбор отмечается в разделе «КП».</p>`:""}<table><tr><th>Позиция</th><th>Кол-во</th><th>По комнатам и отрезки</th></tr>${t.rows.map(s=>(s.g!==e?`<tr class="g"><td colspan="3">${e=s.g}</td></tr>`:"")+`<tr><td>${jt(s.n)}${s.note?`<small>${jt(s.note)}</small>`:""}</td><td><b>${s.qty.split("; ").join("<br>")}</b></td><td class="sm">${s.rooms.map(r=>`<b>${jt(r[0])}</b>: ${jt(r[1])}`).join("<br>")}</td></tr>`).join("")}</table></div><div class="mf col"><div class="row"><button class="b pri" data-c1>Копировать текстом</button><button class="b" data-c2>Скачать CSV для Excel</button></div><small class="mu">Количество посчитано по плану</small></div>`,"full");Ut("[data-c1]",i).onclick=()=>{let s="",r=`Закупка: ${n.name}, ${fs(Date.now())}
`;for(let a of t.rows)a.g!==s&&(r+=`
${s=a.g}
`),r+=`• ${a.n} — ${a.qty}${a.note?` (${a.note})`:""}
`;Sd(r)},Ut("[data-c2]",i).onclick=()=>Rd(n)}function Rd(n){let t=i=>(i=String(i),/^[=+\-@]/.test(i)&&(i="'"+i),/[;"\n]/.test(i)?'"'+i.replace(/"/g,'""')+'"':i),e=[["Группа","Позиция","Кол-во","Ед.","По комнатам и отрезки","Примечание"],...To(n).rows.map(i=>[i.g,i.n,i.num,i.unit,i.rooms.map(s=>s[0]+": "+s[1]).join("; "),i.note])];zr(new Blob(["\uFEFF"+e.map(i=>i.map(t).join(";")).join(`\r
`)],{type:"text/csv;charset=utf-8"}),`${Qc(n.name)} — закупка.csv`),$t("CSV готов")}function EM(){let n=ki(zi("Скачать")+`<div class="mc ex">${[["png","План картинкой","PNG, белый фон, с размерами"],["jpg","3D картинкой","То, что сейчас в 3D: день или вечер"],["pdf","КП в PDF","Картинки, план, состав и цена"],["csv","Ведомость закупки","CSV для Excel"],["json","Файл проекта","Чтобы перенести на другое устройство"]].map(t=>`<button class="opt" data-e="${t[0]}"><span><b>${t[1]}</b><small>${t[2]}</small></span></button>`).join("")}</div>`,"low");n.addEventListener("click",async t=>{let e=t.target.closest("[data-e]")?.dataset.e;if(!e)return;n.close();let i=Qt(),s=Le(),r=Qc(Bt.name);if(e==="png"){let a=await Jc("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(Qr(i,s,800,800))),o=document.createElement("canvas");o.width=o.height=1600,o.getContext("2d").drawImage(a,0,0,1600,1600),o.toBlob(l=>zr(l,`${r} — ${Qc(i.name)} план.png`))}else if(e==="jpg")try{let a;w.view!=="2d"&&tn?(tn.now(),a=tn.el.toDataURL("image/jpeg",.93)):a=lh(i,s,w.day,w.off,1600,1200),zr(new Blob([Uint8Array.from(atob(a.split(",")[1]),o=>o.charCodeAt(0))],{type:"image/jpeg"}),`${r} — 3D.jpg`)}catch{$t("Не получилось сделать картинку")}else e==="pdf"?ch(Bt,Nt.me):e==="csv"?Rd(Bt):zr(new Blob([JSON.stringify({app:"potolok",v:1,projects:[Bt]})],{type:"application/json"}),r+".json")})}var Qm=!1;async function TM(){let n=location.hash;if(n.startsWith("#kp=")){Qm=!0;try{let t=Uint8Array.from(atob(n.slice(4).replace(/-/g,"+").replace(/_/g,"/")),i=>i.charCodeAt(0)),e=JSON.parse(new TextDecoder().decode(await Jm(t,new DecompressionStream("deflate-raw"))));if(!Td(e.p))throw 0;document.title=e.p.name,Jn.innerHTML='<div class="pub kp"></div>',Ym(Ut(".pub"),{me:{name:"",phone:"",note:""},...e})}catch{Jn.innerHTML='<p class="empty">Ссылка повреждена или скопирована не полностью. Попросите мастера отправить её ещё раз.</p>'}}else on.on?on.boot():bi()}addEventListener("hashchange",()=>{location.hash.startsWith("#kp=")&&location.reload()});var tg=()=>innerWidth<900,eg=()=>!!(w.sel||w.tab!=="meas"||w.open&&tg());function jc(){let n=document.querySelectorAll(".mw").length+(Vs?1:0);return Ut(".ed")&&Bt?(n++,w.draft&&(n+=Math.max(1,w.draft.pts.length)),w.dg&&n++,eg()&&!w.draft&&n++,w.view==="3d"&&w.tab!=="show"&&n++):Ut(".gate[data-back], .gate [data-sw]")&&Ut(".gate [name=name]")&&n++,n}function AM(){let n=[...document.querySelectorAll(".mw")].pop();if(n)return n.close();if(Vs)return Hr();if(!Ut(".ed"))return Ut(".gate [data-sw]")?.click();if(w.draft)return w.draft.pts.length>1?Ed():ps.dCancel();if(w.dg)return w.dg=null,ue();if(eg()){let t=w.tab;return w.sel=null,w.tab="meas",tg()&&(w.open=!1),t==="show"&&w.auto&&(w.view=w.auto,w.auto=!1),w.vp=null,ue()}if(w.view==="3d")return w.view="2d",w.vp=null,ue();ps.home()}var kr=history.state?.back||0,nh=!1;function vd(){if(nh)return;let n=jc();for(;kr<n;)history.pushState({back:++kr},"");kr>n&&(nh=!0,history.go(n-kr))}addEventListener("popstate",n=>{if(kr=n.state?.back||0,nh)return nh=!1,vd();for(let t=0;t<50&&jc()>kr;t++){let e=jc();if(AM(),jc()>=e)break}vd()});new MutationObserver(vd).observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["class","data-tab","data-view","hidden"]});on.init({$:Ut,I:ve,ic:Re,esc:jt,modal:ki,mh:zi,ask:Yc,toast:$t,wa:Fm,phone:sh,dstr:fs,when:fd,copy:Sd,root:Jn,LOGO:ih,home:bi,useAccount:oM,demo:Dm,okP:Td,get DB(){return Nt},get cur(){return Bt},flush:()=>$n.set(Nt),put:n=>{Nt.projects=n}});TM();window.__TEST&&(window.__app={S:w,get cur(){return Bt},get DB(){return Nt},A:ps,Q:xo,D:Ao,pdf:ch,kpLink:Ad,get v3(){return tn},shot:lh});})();
