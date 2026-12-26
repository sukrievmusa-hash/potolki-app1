// Вход, доступ по сроку, обмен с сервером и установка на телефон.
// Без настроек сервера (сборка одним файлом) всё это выключено, приложение работает локально.
const CFG=__CLOUD__;
const AUTH='potolok.auth',THEME='potolok.theme',DAY=864e5,OFFLINE_DAYS=14;
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const ERR={bad_phone:'Проверьте номер телефона',bad_name:'Напишите имя',weak_pass:'Пароль от 8 символов, не длиннее 72',exists:'Этот номер уже зарегистрирован',bad_login:'Номер или пароль не подходят',too_many:'Слишком много попыток. Подождите 15 минут',net:'Нет связи с сервером. Проверьте интернет',self:'Свой доступ здесь не меняют',bad_bot:'Проверьте токен бота и номер чата'};
const msg=e=>ERR[e]||'Не получилось. Попробуйте ещё раз';
// без входа: несколько объектов на этом устройстве, после входа они переходят в аккаунт
const GUEST='guest',LIMIT=3;
const canNew=n=>{if(!CFG||auth||n<LIMIT)return true;login(`Без регистрации можно сделать объектов: ${LIMIT}. Зарегистрируйтесь, и всё сохранится в аккаунте.`,true);return false};
function guest(){X.useAccount(GUEST);X.root.innerHTML='';if(!X.DB.projects.length&&!X.DB.seen){X.DB.projects.push(X.demo()[0]);X.DB.seen=1;X.flush()}X.home()}
function adopt(){const g=ls.get('potolok.v1:'+GUEST);if(!g)return;const D=X.DB,l=(g.projects||[]).filter(p=>!p.demo&&X.okP(p));for(const p of l){if(D.projects.some(q=>q.id===p.id))continue;D.projects.push({...p,updated:Date.now()})}if(!D.me.prices&&g.me?.prices)D.me={...D.me,prices:g.me.prices,markup:g.me.markup};if(!D.me.name&&g.me?.name)D.me={...D.me,name:g.me.name,phone:g.me.phone,note:g.me.note};X.flush();ls.set('potolok.v1:'+GUEST,null);if(l.length)X.toast('Объекты перенесены в аккаунт: '+l.length)}
const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Almaty'});
const ru=d=>d.split('-').reverse().join('.');
const meKey=m=>JSON.stringify([m?.name||'',m?.phone||'',m?.note||'',...(m?.shrink?[m.shrink]:[]),...(m?.prices?[m.prices,m.markup||0]:[])]);
let X,auth=null,busy=null,again=false,timer,state='idle',pending=0,offer=null;

async function rpc(fn,args){let r;
 try{r=await fetch(CFG.url+'/rest/v1/rpc/ceil_'+fn,{method:'POST',headers:{apikey:CFG.key,'Content-Type':'application/json'},body:JSON.stringify(args)})}catch{throw 'net'}
 if(r.status>=500)throw 'net';const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch{throw 'net'}
 if(!r.ok)throw j?.message||'fail';if(j?.error)throw j.error;return j}
const call=(fn,a={})=>rpc(fn,{p_token:auth.token,...a});
const setAuth=a=>{auth=a;ls.set(AUTH,a)};
const status=()=>{const u=auth.user;if(u.status==='active'&&u.role!=='admin'&&u.until&&u.until<today())return'expired';return u.status};

// ---------- обмен: отправить изменённое, забрать новое
function diff(){const D=X.DB,s=D.synced||{},out=[];for(const p of D.projects)if(s[p.id]!==p.updated)out.push({id:p.id,updated:p.updated,data:p});
 const ids=new Set(D.projects.map(p=>p.id));for(const id in s)if(!ids.has(id))out.push({id,updated:Math.max(Date.now(),s[id]+1),deleted:true});return out}
const unsynced=()=>diff().length>0||(X.DB.meS!=null&&meKey(X.DB.me)!==X.DB.meS);
async function exchange(){const D=X.DB,uid=auth.user.id,first=!D.since,all=diff(),big=all.filter(c=>c.data&&JSON.stringify(c.data).length>240000),ch=all.filter(c=>!big.includes(c)).slice(0,20).map(c=>({...c,data:c.data&&JSON.parse(JSON.stringify(c.data))}));
 const mk=meKey(D.me),meCh=!first&&mk!==D.meS;
 const r=await call('sync',{p_changes:ch,p_since:D.since||null,...(meCh?{p_me:D.me,p_me_updated:Date.now()}:{})});
 if(!auth||auth.user.id!==uid||X.DB!==D)return false;
 D.synced??={};const back=new Set(r.rows.map(q=>q.id));let hold=false,seen=false;
 for(const c of ch)if(!back.has(c.id)){if(c.deleted)delete D.synced[c.id];else D.synced[c.id]=c.updated}
 for(const q of r.rows){const i=D.projects.findIndex(p=>p.id===q.id),loc=D.projects[i],sent=ch.find(c=>c.id===q.id);
  if(X.cur&&X.cur.id===q.id){hold=true;continue}
  if(loc&&loc.updated!==(sent?sent.updated:D.synced[q.id])&&!(loc.updated<q.updated))continue;
  if(q.deleted){if(i>=0)D.projects.splice(i,1);delete D.synced[q.id];seen=true}
  else if(X.okP(q.data)){const p={...q.data,id:q.id,updated:q.updated};if(i>=0)D.projects[i]=p;else D.projects.push(p);D.synced[q.id]=q.updated;seen=true}}
 if(!hold)D.since=r.now;
 if(meKey(D.me)===mk){if(r.me)D.me={name:'',phone:'',note:'',...(first&&!r.me.prices&&D.me.prices?{prices:D.me.prices,markup:D.me.markup}:{}),...r.me};else if(first&&!D.me.name)D.me={...D.me,name:auth.user.name,phone:'+'+auth.user.phone};D.meS=r.me?meKey(D.me):''}
 if(first&&!r.rows.length&&!D.projects.length){D.projects.push(X.demo()[0]);seen=true}
 pending=r.pending||0;setAuth({...auth,user:r.user,seen:Date.now()});X.flush();
 if(seen&&!X.cur&&X.$('.home'))X.home();
 if(big.length)X.toast(`«${big[0].data.name}» слишком большой для сервера. Сохраните его файлом`);
 return all.length-big.length>ch.length||(!hold&&diff().length>big.length)}
function sync(){if(!auth||status()!=='active')return Promise.resolve();if(busy){again=true;return busy}clearTimeout(timer);state='busy';paint();
 busy=(async()=>{try{for(let i=0;i<60&&await exchange();i++);state='ok'}catch(e){if(e==='net')state='net';else if(e==='auth')return lost();else if(['pending','blocked','expired'].includes(e)){setAuth({...auth,user:{...auth.user,status:e}});gate();return}else{state='fail';console.warn('sync',e)}}
  finally{busy=null;paint();if(again){again=false;if(state==='ok')changed()}}})();return busy}
function changed(){if(!CFG||!auth||busy){again=!!busy;return}clearTimeout(timer);timer=setTimeout(()=>{if(unsynced())sync();else paint()},1500)}
function lost(){setAuth(null);X.useAccount(null);closeAll();login('Вход на этом устройстве закончился. Войдите снова')}
const closeAll=()=>document.querySelectorAll('.mw').forEach(m=>m.close());

// ---------- экраны входа
const page=h=>{X.root.innerHTML=`<div class="gate"><div class="gin"><img src="${X.LOGO}" alt="Логотип" width="84" height="84">${h}</div></div>`};
const field=(l,a)=>`<label class="f"><span>${l}</span><input ${a}></label>`;
const PH='name="phone" type="tel" autocomplete="username" inputmode="tel" placeholder="+7 700 000 00 00" required',NP='type="password" autocomplete="new-password" minlength="8" maxlength="72" required';
const instBtn=()=>installed()?'':`<button class="b w inst" type="button" data-inst>${X.I(X.ic.dl,18)} Скачать приложение</button><button class="lnk" type="button" data-ios>Инструкция для iPhone</button>`;
function onForm(f,fn){f.onsubmit=async e=>{e.preventDefault();const b=X.$('[type=submit]',f),er=X.$('.err',f);if(b.disabled)return;b.disabled=true;er.textContent='';try{await fn(Object.fromEntries(new FormData(f)))}catch(x){if(typeof x!=='string')console.error(x);er.textContent=msg(x)}b.disabled=false}}
const wireInst=()=>{const b=X.$('.gate [data-inst]');if(!b)return;b.onclick=install;X.$('.gate [data-ios]').onclick=()=>guide(true)};
function login(note='',reg=false){page(`<h1>${reg?'Регистрация':'Вход'}</h1>${note?`<p class="note">${note}</p>`:''}<form>${reg?field('Имя','name="name" autocomplete="name" maxlength="80" required'):''}${field('Телефон',PH)}${field(reg?'Придумайте пароль, от 8 символов':'Пароль',reg?'name="pass" '+NP:'name="pass" type="password" autocomplete="current-password" required')}<p class="err" role="alert"></p><button class="b pri w" type="submit">${reg?'Зарегистрироваться':'Войти'}</button></form><button class="lnk" data-sw>${reg?'У меня уже есть вход':'Зарегистрироваться'}</button>${reg?'':'<p class="mu">Забыли пароль? Напишите администратору, он задаст новый.</p>'}<button class="lnk" data-guest>Пока без регистрации</button>${instBtn()}`);
 X.$('[data-sw]').onclick=()=>login('',!reg);X.$('[data-guest]').onclick=guest;if(reg)X.$('.gate').dataset.back=1;wireInst();
 onForm(X.$('.gate form'),async d=>{setAuth({...await rpc(reg?'register':'login',reg?{p_phone:d.phone,p_name:d.name,p_pass:d.pass}:{p_phone:d.phone,p_pass:d.pass}),seen:Date.now()});enter()})}
const GATE={pending:['Заявка отправлена','Администратор ещё не открыл вам доступ. Как только откроет, нажмите «Проверить».'],expired:['Срок доступа закончился','Ваши объекты сохранены. Попросите администратора продлить доступ, и всё откроется снова.'],blocked:['Доступ закрыт','Ваши объекты сохранены. Чтобы вернуть доступ, напишите администратору.'],offline:['Нужен интернет',`Приложение ${OFFLINE_DAYS} дней не связывалось с сервером. Подключитесь к сети и нажмите «Проверить».`]};
function gate(k=status()){closeAll();X.useAccount(null);const[t,p]=GATE[k]||GATE.pending;page(`<h1>${t}</h1><p>${p}</p><p class="mu">${X.esc(auth.user.name)}, +${auth.user.phone}</p><button class="b pri w" data-chk>Проверить</button>${instBtn()}<button class="lnk" data-out>Выйти</button>`);wireInst();
 X.$('[data-out]').onclick=()=>{const t=auth.token;setAuth(null);rpc('logout',{p_token:t}).catch(()=>{});login()};X.$('[data-chk]').onclick=()=>check(true)}
async function check(loud){try{const u=await call('me');setAuth({...auth,user:u,seen:Date.now()});if(u.status==='active')enter();else{gate();if(loud)X.toast(u.status==='pending'?'Доступ пока не открыт':'Пока без изменений')}}catch(e){if(e==='auth')lost();else if(loud)X.toast(msg(e))}}
function enter(){if(status()!=='active')return gate();if(Date.now()-(auth.seen||0)>OFFLINE_DAYS*DAY){gate('offline');return check()}X.useAccount(auth.user.id);adopt();X.root.innerHTML='';X.home();sync();deep()}
// кнопки из Telegram: #u=<человек> и #people
async function deep(){const h=location.hash,m=h.match(/^#(?:u=([0-9a-f-]{36})|people)$/);if(!m)return;history.replaceState(history.state,'',location.pathname+location.search);if(auth.user.role!=='admin')return;closeAll();await people();if(!m[1])return;try{const u=(await call('admin_list')).find(z=>z.id===m[1]);u?person(u,()=>{closeAll();people()}):X.toast('Этого человека уже нет в списке')}catch(e){X.toast(msg(e))}}

// ---------- главная
const STATE={idle:'',busy:'Сохраняем на сервере…',ok:'Всё сохранено на сервере.',net:'Нет связи. Изменения уйдут на сервер, когда появится интернет.',fail:'Сервер не принял изменения. Они остались на этом устройстве.'};
const banner=()=>!auth?`<div class="note bnr"><span>Без регистрации объекты лежат только на этом устройстве. В аккаунте они не потеряются.</span><button class="b pri" data-a="acc">Войти</button></div>`:`<div class="note bnr"><span>Объекты хранятся в вашем аккаунте, их видите только вы. <span class="sy"></span></span>${installed()||ls.get('potolok.noinst')?'':'<button class="b pri" data-a="install">Скачать приложение</button>'}</div>`;
function paint(){const s=X.$('.sy');if(s&&auth)s.textContent=state==='ok'&&unsynced()?STATE.busy:STATE[state];const i=X.$('.acc i');if(i){i.hidden=!pending;i.textContent=pending}}
function account(){if(!auth)return login();const u=auth.user,adm=u.role==='admin';const m=X.modal(X.mh('Аккаунт')+`<div class="mc"><div class="st"><b>${X.esc(u.name)}</b><span>+${u.phone}</span></div><div class="st"><b>${adm?'Администратор':u.until?'Доступ до '+ru(u.until):'Доступ без срока'}</b><span>${unsynced()?'Есть изменения, которые ещё не на сервере':'Все объекты сохранены на сервере'}</span></div>${adm?`<button class="opt" data-k="people"><span><b>Люди и доступ</b><small>${pending?'Новых заявок: '+pending:'Открыть, продлить или закрыть доступ'}</small></span><i>›</i></button><button class="opt" data-k="tg"><span><b>Заявки в Telegram</b><small>Бот пишет вам о каждой новой заявке</small></span><i>›</i></button>`:''}${installed()?'':'<button class="opt" data-k="inst"><span><b>Установить приложение</b><small>Значок на экране телефона, работает и без сети</small></span><i>›</i></button>'}<button class="opt" data-k="pass"><span><b>Сменить пароль</b><small>На других устройствах придётся войти заново</small></span><i>›</i></button><button class="opt" data-k="out"><span><b>Выйти</b><small>Объекты останутся в аккаунте</small></span><i>›</i></button></div>`,'low');
 m.addEventListener('click',e=>{const k=e.target.closest('[data-k]')?.dataset.k;if(!k)return;m.close();({people,tg,inst:install,pass,out})[k]()})}
async function out(){X.toast('Сохраняем и выходим…');await sync();if(!auth)return;const go=()=>{const id=auth.user.id,t=auth.token;setAuth(null);pending=0;state='idle';X.useAccount(null);ls.set('potolok.v1:'+id,null);rpc('logout',{p_token:t}).catch(()=>{});closeAll();login()};
 if(unsynced())X.ask('Часть изменений не попала на сервер и пропадёт. Всё равно выйти?','Выйти без сохранения',go);else go()}
function pass(){const m=X.modal(X.mh('Новый пароль')+`<form class="mc">${field('Текущий пароль','name="old" type="password" autocomplete="current-password" required')}${field('Новый пароль, от 8 символов','name="nw" '+NP)}<p class="err" role="alert"></p><button class="b pri" type="submit">Сменить</button></form>`,'low');onForm(X.$('form',m),async d=>{await call('password',{p_old:d.old,p_new:d.nw});m.close();X.toast('Пароль изменён')})}

// ---------- администратор
const plus=(d,n,mon)=>{const [y,m,q]=d.split('-').map(Number);if(!mon){return new Date(Date.UTC(y,m-1,q+n)).toISOString().slice(0,10)}const last=new Date(Date.UTC(y,m-1+n+1,0)).getUTCDate();return new Date(Date.UTC(y,m-1+n,Math.min(q,last))).toISOString().slice(0,10)};
const TERMS=[['7 дней',7,0],['1 месяц',1,1],['3 месяца',3,1],['Год',12,1],['Без срока',null]];
const stat=u=>u.role==='admin'?'администратор':u.status==='pending'?'ждёт доступа':u.status==='blocked'?'закрыт':u.status==='expired'?'закончился '+ru(u.until):u.until?'до '+ru(u.until):'без срока';
async function people(){const m=X.modal(X.mh('Люди и доступ',`<button class="b" data-add>${X.I(X.ic.plus,16)} Добавить</button>`)+'<div class="mc"><label class="ck" data-open hidden><input type="checkbox">Пускать новых сразу, без одобрения</label><input type="search" placeholder="Имя или телефон" aria-label="Поиск"><div class="ppl"><p class="mu">Загружаем…</p></div></div>');let L=[];const box=X.$('.ppl',m),q=X.$('input[type=search]',m),ob=X.$('[data-open]',m),oc=X.$('input',ob),op=r=>{ob.hidden=false;oc.checked=r.on};
 call('admin_open').then(op).catch(()=>{});oc.onchange=()=>call('admin_open',{p_on:oc.checked}).then(r=>{op(r);X.toast(r.on?'Новые входят сразу':'Новые ждут вашего одобрения')}).catch(e=>{oc.checked=!oc.checked;X.toast(msg(e))});
 const draw=()=>{const f=q.value.trim().toLowerCase(),d=f.replace(/\D/g,'');box.innerHTML=L.filter(u=>!f||u.name.toLowerCase().includes(f)||(d&&u.phone.includes(d.replace(/^8/,'7')))).map(u=>`<button class="opt ${u.status}" data-u="${u.id}"><span><b>${X.esc(u.name)}</b><small>+${u.phone} · объектов: ${u.projects}</small></span><em>${stat(u)}</em></button>`).join('')||'<p class="mu">Никого не нашлось.</p>'};
 const load=async()=>{try{L=await call('admin_list');pending=L.filter(u=>u.status==='pending').length;paint();draw()}catch(e){box.innerHTML=`<p class="err">${msg(e)}</p>`}};
 q.oninput=draw;X.$('[data-add]',m).onclick=()=>add(load);box.onclick=e=>{const id=e.target.closest('[data-u]')?.dataset.u,u=L.find(z=>z.id===id);if(u)person(u,load)};await load()}
function termUI(from){let until=null,pick=false;const html=`<span class="cap">Срок доступа${from>today()?', считая от '+ru(from):''}</span><div class="wrap">${TERMS.map((t,i)=>`<button type="button" class="pill" data-t="${i}">${t[0]}</button>`).join('')}</div><label class="f"><span>Или последний день</span><input type="date" min="${today()}"></label>`;
 return{html,wire(el,fn){const inp=X.$('[type=date]',el),set=(v,i)=>{until=v;pick=true;inp.value=v||'';el.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',+b.dataset.t===i));fn(v)};el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const[,n,mon]=TERMS[+b.dataset.t];set(n==null?null:plus(from,n,mon),+b.dataset.t)});inp.onchange=()=>inp.value&&set(inp.value,-1);return{set}},get until(){return until},get pick(){return pick}}}
function person(u,done){const adm=u.role==='admin',T=termUI(u.status==='active'&&u.until&&u.until>today()?u.until:today()),off=u.status==='blocked';
 const m=X.modal(X.mh(X.esc(u.name))+`<div class="mc"><div class="st"><b>+${u.phone}</b><span>Доступ: ${stat(u)} · объектов: ${u.projects} · ${u.seen?'последний раз в приложении: '+X.when(u.seen):'ещё не заходил'}</span></div>${adm?'<p class="mu">Доступ администратора здесь не меняется.</p>':T.html+`<p class="err" role="alert"></p><button class="b pri" data-ok disabled>Выберите срок</button><button class="opt" data-pw><span><b>Задать новый пароль</b><small>Если человек забыл свой</small></span><i>›</i></button>${off?'':'<button class="b red" data-bl>Закрыть доступ</button>'}`}<a class="b" target="_blank" rel="noopener" href="${X.wa(u.phone,'')}">Написать в WhatsApp</a></div>`,'low');if(adm)return;
 const ok=X.$('[data-ok]',m),er=X.$('.err',m),set=async(s,d,t)=>{try{await call('admin_set',{p_user:u.id,p_status:s,p_until:d});m.close();X.toast(t);done()}catch(e){er.textContent=msg(e)}};
 T.wire(m,v=>{ok.disabled=false;ok.textContent=v?'Открыть до '+ru(v):'Открыть без срока'});ok.onclick=()=>set('active',T.until,'Доступ открыт');
 const bl=X.$('[data-bl]',m);if(bl)bl.onclick=()=>X.ask(`Закрыть доступ: ${X.esc(u.name)}? Объекты останутся на сервере.`,'Закрыть доступ',()=>set('blocked',u.until,'Доступ закрыт'));
 X.$('[data-pw]',m).onclick=()=>{const w=X.modal(X.mh('Новый пароль')+`<form class="mc"><p class="mu">${X.esc(u.name)} войдёт с этим паролем. На всех устройствах вход закроется.</p>${field('Пароль, от 8 символов','name="pass" type="text" autocomplete="off" minlength="8" maxlength="72" required')}<p class="err" role="alert"></p><button class="b pri" type="submit">Сохранить</button></form>`,'low');onForm(X.$('form',w),async d=>{await call('admin_reset',{p_user:u.id,p_pass:d.pass});w.close();X.toast('Пароль изменён')})}}
function add(done){const T=termUI(today());const m=X.modal(X.mh('Добавить человека')+`<form class="mc">${field('Имя','name="name" maxlength="80" required')}${field('Телефон',PH.replace('username','off'))}${field('Пароль, от 8 символов','name="pass" type="text" autocomplete="off" minlength="8" maxlength="72" required')}${T.html}<p class="err" role="alert"></p><button class="b pri" type="submit">Добавить</button></form>`,'low'),w=T.wire(m,()=>{});w.set(plus(today(),1,1),1);
 onForm(X.$('form',m),async d=>{const u=await call('admin_add',{p_phone:d.phone,p_name:d.name,p_pass:d.pass,p_until:T.until});m.close();done();const t=`Вход в приложение для потолков: ${location.origin+location.pathname}\nТелефон: +${u.phone}\nПароль: ${d.pass}`;const z=X.modal(X.mh('Доступ открыт')+`<div class="mc"><p>Отправьте человеку данные для входа.</p><div class="st" style="white-space:pre-wrap;overflow-wrap:anywhere">${X.esc(t)}</div></div><div class="mf"><a class="b grn" target="_blank" rel="noopener" href="${X.wa(u.phone,t)}">Отправить в WhatsApp</a><button class="b" data-cp>Скопировать</button></div>`,'low');X.$('[data-cp]',z).onclick=()=>X.copy(t)})}

// ---------- заявки в Telegram
async function botApi(bot,method,body){let j;try{j=await (await fetch(`https://api.telegram.org/bot${bot}/${method}`,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:undefined)).json()}catch{throw 'Нет связи с Telegram. Проверьте интернет'}
 if(j.ok)return j.result;throw j.error_code===401||j.error_code===404?'Токен не подходит':j.error_code===409?'Этот бот занят другой программой. Впишите номер чата вручную или создайте нового бота':j.error_code===400||j.error_code===403?'Бот не может написать в этот чат. Сначала отправьте боту любое сообщение':'Telegram не ответил. Попробуйте позже'}
async function tg(){const m=X.modal(X.mh('Заявки в Telegram')+`<form class="mc" novalidate><p class="mu tgs">Загружаем…</p><p>1. В Telegram откройте @BotFather, отправьте /mybots, выберите бота и нажмите API Token. Скопируйте токен.</p>${field('Токен бота','name="bot" type="password" autocomplete="off" placeholder="123456:ABC..."')}<p>2. Напишите своему боту любое сообщение, потом нажмите кнопку.</p><button class="b" type="button" data-find>Найти мой чат</button>${field('Номер чата','name="chat" inputmode="numeric" autocomplete="off"')}<p class="err" role="alert"></p><button class="b pri" type="submit">Сохранить и прислать пробное</button><button class="b red" type="button" data-off hidden>Отключить</button></form>`,'low');
 const f=X.$('form',m),er=X.$('.err',m),st=X.$('.tgs',m),off=X.$('[data-off]',m),bot=()=>f.bot.value.trim();
 const show=r=>{st.textContent=r.on?'Подключено. Новые заявки приходят в чат '+r.chat+'.':'Пока не подключено.';off.hidden=!r.on};
 const fail=x=>{er.textContent=typeof x==='string'&&x.includes(' ')?x:msg(x)};
 X.$('[data-find]',m).onclick=async()=>{er.textContent='';try{if(!bot())throw 'Сначала вставьте токен бота';const u=await botApi(bot(),'getUpdates'),c=u.map(z=>z.message?.chat).filter(z=>z?.type==='private').pop();if(!c)throw 'Сообщений пока нет. Напишите боту и нажмите ещё раз';f.chat.value=c.id;X.toast('Нашёл чат: '+(c.first_name||c.username||c.id))}catch(x){fail(x)}};
 f.onsubmit=async e=>{e.preventDefault();const b=X.$('[type=submit]',f);if(b.disabled)return;b.disabled=true;er.textContent='';
  try{const chat=f.chat.value.trim();if(!bot()||!chat)throw 'bad_bot';await botApi(bot(),'sendMessage',{chat_id:chat,text:'Готово. Сюда будут приходить заявки из приложения потолков.'});show(await call('admin_telegram',{p_bot:bot(),p_chat:chat}));f.bot.value='';X.toast('Подключено. Проверьте Telegram')}catch(x){fail(x)}b.disabled=false};
 off.onclick=async()=>{try{show(await call('admin_telegram',{p_bot:''}));X.toast('Отключено')}catch(x){fail(x)}};
 try{show(await call('admin_telegram'))}catch(x){st.textContent=x==='net'?msg(x):'База ещё не обновлена для Telegram.'}}

// ---------- установка на телефон
const installed=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
async function install(){if(offer){const o=offer;offer=null;o.prompt();try{await o.userChoice}catch{}return}guide(isIOS())}
const isIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function guide(iosFirst){const steps=a=>a.map((t,i)=>`<p>${i+1}. ${t}</p>`).join(''),
 ios=`<h4>iPhone и iPad</h4>${steps(['Откройте эту страницу в <b>Safari</b> (не внутри Telegram или WhatsApp).',`Нажмите «Поделиться» ${X.I('<path d="M12 15V4M8 8l4-4 4 4M6 11H5v9h14v-9h-1"/>',16)} внизу экрана. Если кнопки не видно, сначала нажмите «•••».`,'Пролистайте вниз и выберите <b>«На экран „Домой“»</b>.','Нажмите <b>«Добавить»</b>. Значок появится на экране.'])}`,
 and=`<h4>Android</h4>${steps(['Откройте эту страницу в <b>Chrome</b>.','Нажмите три точки справа вверху.','Выберите <b>«Установить приложение»</b> или «Добавить на главный экран».'])}`;
 X.modal(X.mh('Скачать приложение')+`<div class="mc guide">${iosFirst?ios+and:and+ios}</div><div class="mf"><button class="b" data-cp>Скопировать ссылку</button><button class="b pri" data-x>Понятно</button></div>`,'low').querySelector('[data-cp]').onclick=()=>X.copy(location.origin+location.pathname)}

export const cloud={on:!!CFG,canNew,changed,account,install,banner,paint(){if(CFG)paint()},theme(v){if(v)ls.set(THEME,v);return CFG?ls.get(THEME):null},sync,
 init(x){X=x;if(!CFG)return;
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();offer=e});addEventListener('appinstalled',()=>{offer=null;ls.set('potolok.noinst',1);X.toast('Приложение установлено')});
  if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
  addEventListener('online',()=>sync());addEventListener('hashchange',()=>{if(auth&&!X.$('.gate'))deep()});document.addEventListener('visibilitychange',()=>{if(!auth||location.hash.startsWith('#kp='))return;if(document.visibilityState!=='visible'){if(X.$('.home,.ed')&&unsynced())sync();return}if(X.$('.gate'))check();else sync()});
  addEventListener('storage',e=>{if(e.key!==AUTH||location.hash.startsWith('#kp='))return;const n=ls.get(AUTH);if(n?.token!==auth?.token)location.reload()})},
 boot(){auth=ls.get(AUTH);if(!auth?.token)return guest();enter();if(X.$('.gate'))check()}};
