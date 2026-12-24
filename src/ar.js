// Замер камерой (WebXR, Chrome на Android с ARCore): человек наводит прицел на углы пола и ставит точки.
// Трёхмерную сцену не рисуем: точки и размеры проецируются на слой поверх камеры.
import {fmt,dist} from './geo.js';
const mul=(m,x,y,z,w)=>[0,1,2,3].map(i=>m[i]*x+m[4+i]*y+m[8+i]*z+m[12+i]*w);
export const project=(view,p,W,H)=>{const e=mul(view.transform.inverse.matrix,...p,1),c=mul(view.projectionMatrix,...e);return c[3]>0?[(c[0]/c[3]+1)/2*W,(1-c[1]/c[3])/2*H]:null};
// куда смотрит прицел: найденная горизонтальная поверхность, а после первой точки ещё и плоскость пола по лучу из камеры
export function aim(hit,cam,floor){if(hit&&hit[5]>.9&&(floor==null||Math.abs(hit[13]-floor)<.25))return[hit[12],floor??hit[13],hit[14]];
 if(floor==null||!cam)return null;const d=[-cam[8],-cam[9],-cam[10]];if(d[1]>-.12)return null;const t=(floor-cam[13])/d[1];return t>0&&t<15?[cam[12]+d[0]*t,floor,cam[14]+d[2]*t]:null}
const cm=p=>[p[0]*100,p[2]*100];   // вид сверху: x вправо, z вниз, как на плане

export const arSupported=async()=>{try{return!!await navigator.xr?.isSessionSupported('immersive-ar')}catch{return false}};

export async function arMeasure(done,cancel){
 const el=document.createElement('div');el.className='ar';el.innerHTML=`<svg></svg><i class="cross"></i><p class="hint" role="status"></p><div class="arb"><button class="b" data-k="x">Отмена</button><button class="b" data-k="undo">Убрать</button><button class="b pri" data-k="add">Точка</button><button class="b" data-k="ok">Готово</button></div>`;
 document.body.append(el);const $=s=>el.querySelector(s),svg=$('svg'),hint=$('.hint');let session,src,pts=[],cur=null,floor=null,ended=false,saved=false,last='';
 const end=()=>{ended=true;el.remove()};
 try{session=await navigator.xr.requestSession('immersive-ar',{requiredFeatures:['hit-test','dom-overlay'],domOverlay:{root:el}})}catch(e){end();throw e}
 session.addEventListener('end',()=>{end();if(!saved)cancel?.()});
 try{const gl=document.createElement('canvas').getContext('webgl',{xrCompatible:true});await gl.makeXRCompatible?.();
  session.updateRenderState({baseLayer:new XRWebGLLayer(session,gl)});
  const ref=await session.requestReferenceSpace('local');src=await session.requestHitTestSource({space:await session.requestReferenceSpace('viewer')});
  const frame=(t,f)=>{if(ended)return;session.requestAnimationFrame(frame);const L=session.renderState.baseLayer;gl.bindFramebuffer(gl.FRAMEBUFFER,L.framebuffer);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
   const pose=f.getViewerPose(ref);if(!pose)return;const hit=f.getHitTestResults(src)[0]?.getPose(ref)?.transform.matrix;cur=aim(hit,pose.transform.matrix,floor);draw(pose.views[0])};
  session.requestAnimationFrame(frame)}catch(e){session.end().catch(()=>{});end();throw e}
 function draw(view){const W=el.clientWidth||innerWidth,H=el.clientHeight||innerHeight,P=p=>project(view,p,W,H);let s='';
  const seg=(a,b,live)=>{const A=P(a),B=P(b);if(!A||!B)return;const x=(A[0]+B[0])/2,y=(A[1]+B[1])/2,t=fmt(Math.round(dist(cm(a),cm(b))));s+=`<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" class="${live?'live':''}"/><rect x="${x-30}" y="${y-13}" width="60" height="24" rx="12"/><text x="${x}" y="${y+4}">${t}</text>`};
  for(let i=1;i<pts.length;i++)seg(pts[i-1],pts[i]);if(cur&&pts.length)seg(pts.at(-1),cur,true);
  for(const p of pts){const A=P(p);if(A)s+=`<circle cx="${A[0]}" cy="${A[1]}" r="7"/>`}
  if(cur){const A=P(cur);if(A)s+=`<circle cx="${A[0]}" cy="${A[1]}" r="13" class="aim"/>`}
  svg.innerHTML=s;const n=pts.length,near=n>2&&cur&&dist(cm(cur),cm(pts[0]))<20;
  const h=!cur?(n?'Опустите прицел на пол':'Наведите на пол и медленно поводите телефоном'):near?'Это первый угол. Нажмите «Готово»':n?`Угол ${n+1}. От прошлого: ${fmt(Math.round(dist(cm(pts.at(-1)),cm(cur))))} см`:'Наведите прицел на первый угол пола и нажмите «Точка»';
  if(h!==last){hint.textContent=last=h}$('[data-k=add]').disabled=!cur;$('[data-k=undo]').disabled=!n;$('[data-k=ok]').disabled=n<3}
 el.addEventListener('beforexrselect',e=>e.preventDefault());
 el.addEventListener('click',e=>{const k=e.target.closest('[data-k]')?.dataset.k;if(!k)return;
  if(k==='add'&&cur){floor??=cur[1];if(!pts.length||dist(cm(cur),cm(pts.at(-1)))>3)pts.push(cur)}
  else if(k==='undo'){pts.pop();if(!pts.length)floor=null}
  else if(k==='x')session.end();
  else if(k==='ok'&&pts.length>2){let p=pts.map(cm);if(p.length>3&&dist(p[0],p.at(-1))<20)p.pop();if(done(p)!==false){saved=true;session.end()}else hint.textContent='Стены пересекаются. Уберите последние точки и поставьте заново'}})}
