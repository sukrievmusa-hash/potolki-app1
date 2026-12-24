import p from 'puppeteer-core';import assert from 'assert';import {execSync} from 'child_process';
execSync('node build.mjs',{stdio:'ignore'});
const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}),g=await b.newPage(),errs=[];await g.setViewport({width:390,height:780,isMobile:true,hasTouch:true});g.on('pageerror',e=>errs.push(e.message));
await g.evaluateOnNewDocument(()=>{window.__TEST=1;
 const I=[1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1];window.__at=[0,0];
 // камера на высоте 1,5 м смотрит строго вниз на точку __at
 const cam=()=>{const[x,z]=window.__at;return[1,0,0,0, 0,0,-1,0, 0,1,0,0, x,1.5,z,1]},inv=()=>{const[x,z]=window.__at;return[1,0,0,0, 0,0,1,0, 0,-1,0,0, -x,z,-1.5,1]};
 const proj=[1.8,0,0,0, 0,0.9,0,0, 0,0,-1,-1, 0,0,-.2,0];
 window.XRWebGLLayer=class{constructor(){this.framebuffer=null}};WebGLRenderingContext.prototype.makeXRCompatible=async()=>{};
 const session={on:{},renderState:{},addEventListener(n,f){this.on[n]=f},updateRenderState(s){Object.assign(this.renderState,s)},requestReferenceSpace:async t=>t,requestHitTestSource:async()=>1,
  requestAnimationFrame(f){setTimeout(()=>f(0,{getViewerPose:()=>({transform:{matrix:cam()},views:[{projectionMatrix:proj,transform:{inverse:{matrix:inv()}}}]}),getHitTestResults:()=>[{getPose:()=>({transform:{matrix:[...I.slice(0,12),window.__at[0],0,window.__at[1],1]}})}]}),30)},
  end:async()=>{session.on.end?.()}};window.__s=session;
 Object.defineProperty(navigator,'xr',{value:{isSessionSupported:async()=>!window.__noar,requestSession:async(m,o)=>{window.__opts=o.requiredFeatures;return session}}})});
await g.goto(new URL('../dist/index.html',import.meta.url).href);const w=m=>new Promise(r=>setTimeout(r,m)),c=async q=>{await(await g.waitForSelector(q)).evaluate(e=>e.click());await w(250)};
await c('.card [data-a=edit]');await c('[data-a=tab][data-v=meas]');await c('[data-a=ar]');await g.waitForSelector('.ar');await w(200);
const go=async(x,z)=>{await g.evaluate((x,z)=>window.__at=[x,z],x,z);await w(150)};
for(const[x,z]of[[0,0],[4,0],[4,3],[0,3]]){await go(x,z);await c('.ar [data-k=add]')}
await go(.05,3);assert((await g.$eval('.ar .hint',e=>e.textContent)).includes('От прошлого: 5'));await go(.05,.05);assert((await g.$eval('.ar .hint',e=>e.textContent)).includes('первый угол'));
await g.screenshot({path:'/tmp/v/ar.png'});await c('.ar [data-k=ok]');assert(!await g.$('.ar'));
const pts=await g.evaluate(()=>__app.cur.rooms[0].pts),area=await g.evaluate(()=>__app.Q.area(__app.cur.rooms[0].pts));assert.equal(pts.length,4);assert(Math.abs(area-12)<.01,'площадь '+area);
await c('[data-a=home]');const n=()=>g.evaluate(()=>__app.DB.projects.length),N=await n();
await c('.fab');await g.waitForSelector('.ar');await c('.ar [data-k=x]');await w(300);assert.equal(await n(),N,'отмена не оставляет пустой объект');assert(await g.$('.home'));
await c('.fab');await g.waitForSelector('.ar');for(const[x,z]of[[0,0],[3,0],[3,2]]){await go(x,z);await c('.ar [data-k=add]')}await c('.ar [data-k=ok]');await w(300);assert.equal(await n(),N+1);assert(await g.$('.ed'));
assert.deepEqual(errs,[]);const g2=await b.newPage();await g2.setViewport({width:800,height:1200,isMobile:true,hasTouch:true});g2.on('pageerror',e=>errs.push(e.message));await g2.goto(new URL('../dist/index.html',import.meta.url).href);await g2.click('.fab');await w(600);assert(await g2.$('.ed')&&!await g2.$('.mw'),'без камеры открывается ручной замер');assert.deepEqual(errs,[]);
console.log('ok замер камерой: 4 угла, 400 × 300 см, 12 м²');await b.close();
