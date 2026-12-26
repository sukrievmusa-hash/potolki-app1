import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {bbox,centroid,inside,dist,edgeDist,nearSeg,segX,angleAt,wlen,area} from './geo.js';
import {K,itemLen,watt,isDoor} from './data.js';
import {winPts} from './plan.js';
const M=.01,WARM=[1,.86,.68],lin=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b]};
const VS=`varying vec2 vL;varying vec2 vM;varying vec3 vW;attribute vec2 uvl;void main(){vL=uvl;vM=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`uniform sampler2D tL;uniform sampler2D tM;uniform vec3 col;varying vec2 vL;varying vec2 vM;
float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 l=texture2D(tL,vL).rgb;gl_FragColor=vec4(col*texture2D(tM,vM).rgb*l,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(rnd(gl_FragCoord.xy)-.5)/200.;}`;
const RVS=`uniform mat4 textureMatrix;varying vec4 vR;varying vec2 vL;varying vec3 vW;attribute vec2 uvl;void main(){vL=uvl;vR=textureMatrix*vec4(position,1.);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const RFS=`uniform vec3 color;uniform sampler2D tDiffuse;uniform sampler2D tL;uniform vec3 col;uniform float gloss;varying vec4 vR;varying vec2 vL;varying vec3 vW;
float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 l=texture2D(tL,vL).rgb;vec2 u=vR.xy/vR.w;vec3 r=vec3(0.);
if(gloss>.5)r=texture2D(tDiffuse,u).rgb;else{for(int i=0;i<16;i++){float a=float(i)*2.4+rnd(gl_FragCoord.xy)*6.28;float d=sqrt((float(i)+.5)/16.)*.045;r+=min(texture2D(tDiffuse,u+vec2(cos(a),sin(a))*d).rgb,vec3(3.));}r/=16.;}
vec3 V=normalize(cameraPosition-vW);float fr=pow(1.-clamp(-V.y,0.,1.),4.);float k=gloss>.5?.2+.6*fr:.07+.28*fr;
gl_FragColor=vec4(mix(col*l,r,k),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(rnd(gl_FragCoord.xy)-.5)/200.;}`;
let WHITE,PARQ,GLOW,TILE;const FLOOR={oak:'#ffffff',dark:'#8a6047',grey:'#b4bac0',tile:'#ffffff'};
function tex(){if(WHITE)return;WHITE=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);WHITE.needsUpdate=true;
 const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const rows=16,h=1024/rows;for(let j=0;j<rows;j++){const cuts=[0];let x=-rn()*200;const L=[];while(x<1024){const w=210+rn()*170;L.push([x,w]);x+=w}
  for(const[x,w]of L){const t=rn(),b=208+t*26;const col=`rgb(${b},${b*.86|0},${b*.68|0})`;g.fillStyle=col;g.fillRect(x,j*h,w,h);
   for(let i=0;i<14;i++){g.strokeStyle=`rgba(${120+rn()*60|0},90,50,${.03+rn()*.06})`;g.lineWidth=.6+rn()*1.6;const y=j*h+rn()*h;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+w*.3,y+rn()*8-4,x+w*.6,y+rn()*8-4,x+w,y+rn()*4-2);g.save();g.beginPath();g.rect(x,j*h,w,h);g.clip();g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+w*.3,y+rn()*8-4,x+w*.6,y+rn()*8-4,x+w,y);g.stroke();g.restore()}
   g.fillStyle='rgba(90,62,34,.35)';g.fillRect(x,j*h,1.6,h)}
  g.fillStyle='rgba(90,62,34,.35)';g.fillRect(0,j*h,1024,1.6)}
 PARQ=new THREE.CanvasTexture(c);PARQ.wrapS=PARQ.wrapT=THREE.RepeatWrapping;PARQ.colorSpace=THREE.SRGBColorSpace;PARQ.anisotropy=8;
 const t=document.createElement('canvas');t.width=t.height=512;const tg=t.getContext('2d');tg.fillStyle='#a9a59e';tg.fillRect(0,0,512,512);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const b=222+rn()*12|0;tg.fillStyle=`rgb(${b},${b-3},${b-8})`;tg.fillRect(i*128+1,j*128+1,126,126)}TILE=new THREE.CanvasTexture(t);TILE.wrapS=TILE.wrapT=THREE.RepeatWrapping;TILE.colorSpace=THREE.SRGBColorSpace;TILE.anisotropy=8;
 const d=document.createElement('canvas');d.width=d.height=128;const q=d.getContext('2d'),r=q.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.18,'rgba(255,255,255,.5)');r.addColorStop(.5,'rgba(255,255,255,.12)');r.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=r;q.fillRect(0,0,128,128);GLOW=new THREE.CanvasTexture(d)}
export class Viewer{
 constructor(){tex();this.el=document.createElement('canvas');this.el.className='gl';
  this.R=new THREE.WebGLRenderer({canvas:this.el,antialias:true,powerPreference:'high-performance'});this.R.toneMapping=THREE.NeutralToneMapping;
  this.S=new THREE.Scene;this.cam=new THREE.PerspectiveCamera(68,1,.03,120);this.G=new THREE.Group;this.H=new THREE.Group;this.S.add(this.G,this.H);this.sel=[];const ga=this.G.add.bind(this.G);this.G.add=o=>{o.userData.k=this.tag;return ga(o)};
  this.hemi=new THREE.HemisphereLight(0xffffff,0xd8d2c8,2.4);this.dl=new THREE.DirectionalLight(0xffffff,.8);this.dl.position.set(2,-3,1);this.S.add(this.hemi,this.dl);
  this.C=new OrbitControls(this.cam,this.el);this.C.enableDamping=false;this.C.minDistance=.3;this.C.maxDistance=30;this.C.rotateSpeed=.6;this.C.addEventListener('change',()=>this.draw());
  this.mode='day';this.off=new Set;this.view='eye';this.w=this.h=0;this.touch()}
 // ---- касание: что под пальцем, перенос выбранного светильника по потолку
 ray(e){const b=this.el.getBoundingClientRect(),r=new THREE.Raycaster;r.setFromCamera(new THREE.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),this.cam);return r}
 ceilAt(e,y=this.r.h*M){const r=this.ray(e).ray,t=(y-r.origin.y)/r.direction.y;return t>0&&t<60?[(r.origin.x+r.direction.x*t)/M,(r.origin.z+r.direction.z*t)/M]:null}
 hit(e){for(const q of this.ray(e).intersectObjects(this.G.children,true)){if(q.object.isSprite)continue;let o=q.object;while(o&&!o.userData.k)o=o.parent;if(!o)continue;let k=o.userData.k;const p=[q.point.x/M,q.point.z/M];
   if(k.k==='ceil'){let b=null,bd=14;for(const i of this.v.items){const g=K[i.t],d=g.lin?nearSeg(...p,[i.x1,i.y1],[i.x2,i.y2]).d-g.d/2:Math.hypot(p[0]-i.x,p[1]-i.y)-(i.d||g.d)/2;if(d<bd){bd=d;b=i}}if(b)k={k:'item',id:b.id}}return{...k,p}}return null}
 touch(){let s=null;const el=this.el;el.addEventListener('pointerdown',e=>{if(!this.on)return;if(s){s=s.drag?s:{dead:1};return}s={x:e.clientX,y:e.clientY,id:e.pointerId};const h=this.hit(e);s.h=h;if(h?.k==='item'&&this.sel.includes(h.id)){s.drag=1;const o=this.v.items.find(q=>q.id===h.id);s.y0=o&&!K[o.t].lin&&(o.t==='chand'||o.t==='pend')?this.r.h*M-.45:undefined;s.p=this.ceilAt(e,s.y0);this.C.enabled=false;el.setPointerCapture(e.pointerId)}},true);
  el.addEventListener('pointermove',e=>{if(!s||s.id!==e.pointerId)return;if(!s.moved&&Math.hypot(e.clientX-s.x,e.clientY-s.y)<7)return;s.moved=1;if(!s.drag||!s.p)return;const p=this.ceilAt(e,s.y0);if(!p)return;const d=this.on.drag(p[0]-s.p[0],p[1]-s.p[1]);if(d){s.d=d;for(const o of[...this.G.children,...this.H.children])if(this.sel.includes(o.userData.k?.id)){o.userData.p0??=o.position.clone();o.position.x=o.userData.p0.x+d[0]*M;o.position.z=o.userData.p0.z+d[1]*M}this.draw()}});
  const up=e=>{if(!s)return;if(s.dead){s=null;return}if(s.id!==e.pointerId)return;const q=s;s=null;if(q.drag){this.C.enabled=true;if(q.d)return this.on.drop(q.d)}if(!q.moved&&e.type==='pointerup')this.on.pick(q.h)};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
 mark(ids){this.sel=ids;this.H.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});this.H.clear();const H=this.r.h*M,mt=()=>new THREE.MeshBasicMaterial({color:0xf09a2c,transparent:true,opacity:.9,depthTest:false,side:THREE.DoubleSide});
  for(const o of this.v.items)if(ids.includes(o.id)){const k=K[o.t];let m;if(k.lin){const g=new THREE.Shape,L=itemLen(o)*M/2+.05,w=k.d*M/2+.05,t=.025;g.moveTo(-L,-w).lineTo(L,-w).lineTo(L,w).lineTo(-L,w).lineTo(-L,-w);const h=new THREE.Path;h.moveTo(-L+t,-w+t).lineTo(-L+t,w-t).lineTo(L-t,w-t).lineTo(L-t,-w+t).lineTo(-L+t,-w+t);g.holes.push(h);const e=new THREE.ShapeGeometry(g);e.rotateX(Math.PI/2);e.rotateY(-Math.atan2(o.y2-o.y1,o.x2-o.x1));m=new THREE.Mesh(e,mt());m.position.set((o.x1+o.x2)/2*M,H-.02,(o.y1+o.y2)/2*M)}
   else{const R=(o.d||k.d)*M/2+.05,e=new THREE.RingGeometry(R,R+.035,48);e.rotateX(Math.PI/2);m=new THREE.Mesh(e,mt());m.position.set(o.x*M,H-.02,o.y*M)}m.renderOrder=9;m.userData.k={id:o.id};this.H.add(m)}this.draw()}
 size(w,h,dpr=Math.min(window.devicePixelRatio||1,2)){if(w<2||h<2||(w===this.w&&h===this.h&&dpr===this.dpr))return;this.w=w;this.h=h;this.dpr=dpr;this.R.setPixelRatio(dpr);this.R.setSize(w,h,false);this.cam.aspect=w/h;this.cam.fov=w<h?72:58;this.cam.updateProjectionMatrix();this.draw()}
 draw(){if(this.q)return;this.q=requestAnimationFrame(()=>{this.q=0;if(this.w)this.R.render(this.S,this.cam)})}
 now(){this.R.render(this.S,this.cam)}
 clear(){this.G.traverse(o=>{o.geometry?.dispose();if(o.isReflector)o.dispose();const m=o.material;if(m&&!o.isSprite){m.uniforms?.tL?.value?.dispose();m.dispose()}});this.G.clear()}
 set(r,v){const key=r.id+r.pts.join();this.r=r;this.v=v;this.build();this.mark(this.sel.filter(i=>v.items.some(o=>o.id===i)));if(this.key!==key){this.key=key;this.preset(this.view)}this.draw()}
 light(mode,off){this.mode=mode;this.off=new Set(off||[]);if(this.r)this.build();this.draw()}
 preset(n){this.view=n;const r=this.r,b=bbox(r.pts),c=centroid(r.pts),H=r.h*M,cx=c[0]*M,cz=c[1]*M,R=Math.max(b.w,b.h)*M,T=this.C.target;
  if(n==='eye'){ // от угла, самого далёкого от центра, внутрь комнаты
   let best=null,bd=-1;r.pts.forEach((p,i)=>{if(angleAt(r.pts,i)>170)return;for(const k of[.2,.35]){const q=[p[0]+(c[0]-p[0])*k,p[1]+(c[1]-p[1])*k];if(!inside(r.pts,...q))continue;const wx=r.windows.reduce((s,w)=>{const m=winPts(r.pts,w);return s+dist(q,m.a)},0);const d=dist(p,c)+wx*.15;if(d>bd){bd=d;best=q}break}});best=best||c;
   this.cam.position.set(best[0]*M,Math.min(1.45,H*.6),best[1]*M);const dx=cx-best[0]*M,dz=cz-best[1]*M,l=Math.hypot(dx,dz)||1;T.set(best[0]*M+dx/l*1.6,Math.min(1.45,H*.6)+.42,best[1]*M+dz/l*1.6)}
  else if(n==='top'){this.cam.position.set(cx+R*.75,H+R*.95,cz+R*.95);T.set(cx,H*.35,cz)}
  else if(n==='low'){this.cam.position.set(cx,.12,cz+.02);T.set(cx,H,cz)}
  else{this.cam.position.set(cx+R*.35,1.0,cz+R*1.55);T.set(cx,H*.6,cz)}
  this.C.update();this.draw()}
 // ---- расчёт освещения
 lamps(){const{r,v}=this,H=r.h*M,L=[],eve=this.mode==='eve',on=g=>eve&&!this.off.has(g);let flux=0;
  const add=(x,y,z,I,kind)=>{L.push({x:x*M,y,z:z*M,I,kind});flux+=I*(kind==='omni'?9:3.1)};
  if(eve)for(const o of v.items){const k=K[o.t];if(!k.g||!on(k.g))continue;
   if(k.lin){const len=itemLen(o)/100,step=k.g==='back'?.12:.18,n=Math.max(1,Math.ceil(len/step)),I=(k.wm||9)*len/n*.075;for(let i=0;i<n;i++){const t=(i+.5)/n;add(o.x1+(o.x2-o.x1)*t,H-.01,o.y1+(o.y2-o.y1)*t,I,'lamb')}}
   else{const W=watt(o);if(o.t==='chand'){for(let i=0;i<3;i++){const a=i*2.09;add(o.x+Math.cos(a)*15,H-.42,o.y+Math.sin(a)*15,W*.0125,'omni')}}
    else if(o.t==='pend'){add(o.x,H-.75,o.y,W*.05,'lamb');add(o.x,H-.66,o.y,W*.006,'omni')}
    else if(o.t==='panel'){for(const a of[-1,1])for(const b of[-1,1])add(o.x+a*15,H-.02,o.y+b*15,W*.075/4,'lamb')}
    else add(o.x,H-(o.t==='trl'?.16:.03),o.y,W*.085,'cone')}}
  const fl=eve&&v.prof==='float'&&on('back');if(fl)flux+=r.pts.reduce((s,_,i)=>s+wlen(r.pts,i)*M,0)*2;
  if(!eve)for(const w of r.windows){if(isDoor(w))continue;const q=winPts(r.pts,w),nx=-q.n[0],nz=-q.n[1];for(let i=0;i<3;i++)for(let j=0;j<3;j++){const t=(i+.5)/3;L.push({x:(q.a[0]+(q.b[0]-q.a[0])*t+nx*3)*M,z:(q.a[1]+(q.b[1]-q.a[1])*t+nz*3)*M,y:(w.sill+w.h*(j+.5)/3)*M,I:w.w*w.h*M*M*.075,kind:'win',nx,nz})}}
  const A=area(r.pts);let amb;const cc=lin(v.color),al=(cc[0]+cc[1]+cc[2])/3;
  if(eve){const b=flux/(A*2+12)*(.36+.2*al);amb=[.018+b*.98,.016+b*.86,.0145+b*.7]}else{const k=.76+.12*al;amb=[k,k*.995,k*.985]}
  // автоэкспозиция: при большом количестве света приглушаем
  let ex=1;if(eve){const e=flux/(A*2+12);ex=e>0?Math.max(.4,Math.min(1.75,Math.pow(.5/e,e>.5?.72:.6))):1}
  return{L,amb,fl,ex,eve,concave:r.pts.some((_,i)=>angleAt(r.pts,i)>181)}}
 E(B,x,y,z,nx,ny,nz){let s=0,d2,c;for(const l of B.L){const dx=l.x-x,dy=l.y-y,dz=l.z-z;d2=dx*dx+dy*dy+dz*dz;const d=Math.sqrt(d2);c=(dx*nx+dy*ny+dz*nz)/d;if(c<=0)continue;let f=1;if(l.kind==='lamb')f=Math.max(0,dy/d);else if(l.kind==='cone'){f=Math.max(0,dy/d);f=f*f*f*f*1.5+f*.12}else if(l.kind==='win')f=Math.max(0,-(dx*l.nx+dz*l.nz)/d);if(f<=0)continue;
   if(B.concave&&this.blocked(x,z,l.x,l.z))continue;s+=l.I*c*f/(d2+.03)}return s}
 blocked(x,z,a,b){const p=this.r.pts,P=[x/M,z/M],Q=[a/M,b/M];P[0]+=(Q[0]-P[0])*.004;P[1]+=(Q[1]-P[1])*.004;for(let i=0;i<p.length;i++)if(segX(P,Q,p[i],p[(i+1)%p.length]))return true;return false}
 bake(w,h,fn){const d=new Uint16Array(w*h*4),F=THREE.DataUtils.toHalfFloat;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const c=fn(i/(w-1),j/(h-1)),k=(j*w+i)*4;for(let q=0;q<3;q++)d[k+q]=F(Math.min(c[q],60));d[k+3]=F(1)}const t=new THREE.DataTexture(d,w,h,THREE.RGBAFormat,THREE.HalfFloatType);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return t}
 build(){this.clear();const{r,v,G}=this,p=r.pts,n=p.length,H=r.h*M,b=bbox(p),B=this.lamps(),eve=B.eve,TC=eve?WARM:[1,1,1];
  this.R.setClearColor(document.documentElement.dataset.theme==='light'?0xe4ddd3:0x171411);const EX=B.ex*(eve?1.15:1);
  const ao=d=>1-.2*Math.exp(-d/.16)-.12*Math.exp(-d/.6);
  const mk=(e,a,ex=0)=>[(B.amb[0]*a+(e+ex)*TC[0])*EX,(B.amb[1]*a+(e+ex)*TC[1])*EX,(B.amb[2]*a+(e+ex)*TC[2])*EX];
  const mat=(tL,col,map)=>new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:{tL:{value:tL},tM:{value:map||WHITE},col:{value:new THREE.Color(col)}}});
  const pull=(x,y)=>{if(inside(p,x,y)&&edgeDist(p,x,y)>2)return[x,y];let m=1e9,q=[x,y],I=0;for(let i=0;i<n;i++){const s=nearSeg(x,y,p[i],p[(i+1)%n]);if(s.d<m){m=s.d;q=s.q;I=i}}const a=p[I],c=p[(I+1)%n],l=dist(a,c);return[q[0]-(c[1]-a[1])/l*2,q[1]+(c[0]-a[0])/l*2]};
  const sh=new THREE.Shape(p.map(q=>new THREE.Vector2(q[0]*M,q[1]*M)));
  const hor=(y,down,tL,m)=>{const g=new THREE.ShapeGeometry(sh),P=g.attributes.position,u=new Float32Array(P.count*2),w=new Float32Array(P.count*2);for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getY(i);u[i*2]=(x/M-b.x0)/b.w;u[i*2+1]=(z/M-b.y0)/b.h;w[i*2]=x/2.4;w[i*2+1]=z/2.4}g.setAttribute('uvl',new THREE.BufferAttribute(u,2));g.setAttribute('uv',new THREE.BufferAttribute(w,2));return g};
  const RN=x=>Math.max(24,Math.min(110,Math.round(x/7)));
  // потолок
  this.tag={k:'ceil'};
  const tc=this.bake(RN(b.w),RN(b.h),(s,t)=>{const q=pull(b.x0+b.w*s,b.y0+b.h*t),d=edgeDist(p,...q)*M;return mk(this.E(B,q[0]*M,H-.004,q[1]*M,0,-1,0),ao(d),B.fl?.9*Math.exp(-d/.07)+.12*Math.exp(-d/.45):0)});
  const gc=hor(H,true);
  let ce;if(v.tex==='mat'){ce=new THREE.Mesh(gc,mat(tc,v.color));}
  else{ce=new Reflector(gc,{textureWidth:v.tex==='gloss'?1024:512,textureHeight:v.tex==='gloss'?1024:512,clipBias:.001,multisample:v.tex==='gloss'?4:0,shader:{name:'c',uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},tL:{value:null},col:{value:new THREE.Color},gloss:{value:0}},vertexShader:RVS,fragmentShader:RFS}});ce.material.uniforms.tL.value=tc;ce.material.uniforms.col.value=new THREE.Color(v.color);ce.material.uniforms.gloss.value=v.tex==='gloss'?1:0}
  ce.rotation.x=Math.PI/2;ce.position.y=H;G.add(ce);
  // пол
  this.tag={k:'floor'};
  const tf=this.bake(RN(b.w),RN(b.h),(s,t)=>{const q=pull(b.x0+b.w*s,b.y0+b.h*t);return mk(this.E(B,q[0]*M,.004,q[1]*M,0,1,0),ao(edgeDist(p,...q)*M))});
  const gf=hor(0);for(let i=0,ix=gf.index;i<ix.count;i+=3){const a=ix.getX(i);ix.setX(i,ix.getX(i+1));ix.setX(i+1,a)}
  const fl=new THREE.Mesh(gf,mat(tf,FLOOR[r.fl]||'#ffffff',r.fl==='tile'?TILE:PARQ));fl.rotation.x=Math.PI/2;G.add(fl);
  // торец плиты снаружи
  {const pos=[];for(let i=0;i<n;i++){const a=p[i],c=p[(i+1)%n],A=[a[0]*M,a[1]*M],C=[c[0]*M,c[1]*M];pos.push(A[0],0,A[1],C[0],0,C[1],C[0],-.12,C[1],A[0],0,A[1],C[0],-.12,C[1],A[0],-.12,A[1])}const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:eve?0x4b4440:0xb9b7b2,side:THREE.DoubleSide})))}
  const std=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.6,...o}),emi=(k,c=[1,.93,.82])=>new THREE.MeshBasicMaterial({color:new THREE.Color(c[0]*k,c[1]*k,c[2]*k)});
  const lum=B.amb[0]*EX;this.hemi.intensity=eve?Math.min(2.2,lum*4+.08):2.5;this.hemi.color.setRGB(...(eve?WARM:[1,1,1]));this.dl.intensity=eve?Math.min(.7,lum*1.6):.7;
  const add=(g,m,x,y,z,par=G)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);par.add(o);return o};
  const glow=(x,y,z,s,k=.5)=>{const o=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,color:new THREE.Color(k,k*.86,k*.66)}));o.position.set(x,y,z);o.scale.setScalar(s);G.add(o)};
  // стены
  for(let i=0;i<n;i++){this.tag={k:'wall',i};const a=p[i],c=p[(i+1)%n],l=dist(a,c)*M,ux=(c[0]-a[0])*M/l,uz=(c[1]-a[1])*M/l,nx=-uz,nz=ux,ax=a[0]*M,az=a[1]*M;
   const s=new THREE.Shape([[0,0],[l,0],[l,H],[0,H]].map(q=>new THREE.Vector2(...q))),ws=r.windows.filter(w=>w.wall===i);
   for(const w of ws){const x0=Math.max(.01,w.off*M),x1=Math.min(l-.01,(w.off+w.w)*M),y0=Math.max(.006,w.sill*M),y1=Math.min(H-.01,(w.sill+w.h)*M);s.holes.push(new THREE.Path([[x0,y0],[x0,y1],[x1,y1],[x1,y0]].map(q=>new THREE.Vector2(...q))))}
   const tw=this.bake(Math.max(12,Math.min(90,Math.round(l/.07))),40,(q,t)=>{const u=Math.max(.02,Math.min(l-.02,q*l)),y=Math.max(.01,Math.min(H-.01,t*H));const x=ax+ux*u+nx*.012,z=az+uz*u+nz*.012,d=H-y;return mk(this.E(B,x,y,z,nx,0,nz),ao(Math.min(u,l-u))*ao(d*.8)*ao(y*1.4),B.fl?2.1*Math.exp(-d/.06)+.62*Math.exp(-d/.28)+.12*Math.exp(-d/.9):0)});
   const g=new THREE.ShapeGeometry(s),P=g.attributes.position,uvl=new Float32Array(P.count*2);for(let j=0;j<P.count;j++){const u=P.getX(j),y=P.getY(j);uvl[j*2]=u/l;uvl[j*2+1]=y/H;P.setXYZ(j,ax+ux*u,y,az+uz*u)}g.setAttribute('uvl',new THREE.BufferAttribute(uvl,2));
   // нормаль внутрь
   const ix=g.index,V3=j=>new THREE.Vector3().fromBufferAttribute(P,ix.getX(j)),nn=V3(1).sub(V3(0)).cross(V3(2).sub(V3(0)));if(nn.x*nx+nn.z*nz<0)for(let j=0;j<ix.count;j+=3){const t=ix.getX(j);ix.setX(j,ix.getX(j+1));ix.setX(j+1,t)}
   G.add(new THREE.Mesh(g,mat(tw,r.wc||(eve?'#f3ede3':'#f4f3f0'))));
   // плинтус и окна
   const quad=(u0,u1,y0,y1,off,m)=>{const g=new THREE.PlaneGeometry(u1-u0,y1-y0),o=new THREE.Mesh(g,m);o.position.set(ax+ux*(u0+u1)/2+nx*off,(y0+y1)/2,az+uz*(u0+u1)/2+nz*off);o.rotation.y=Math.atan2(nx,nz);G.add(o);return o};
   const box=(u0,u1,y0,y1,d0,d1,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(u1-u0,y1-y0,d1-d0),m);o.position.set(ax+ux*(u0+u1)/2+nx*(d0+d1)/2,(y0+y1)/2,az+uz*(u0+u1)/2+nz*(d0+d1)/2);o.rotation.y=Math.atan2(nx,nz);G.add(o)};
   let cur=.012;const base=std(0xffffff);for(const w of ws.filter(w=>w.sill<8).sort((a,b)=>a.off-b.off)){if(w.off*M>cur)quad(cur,w.off*M,.004,.07,.012,base);cur=(w.off+w.w)*M}if(cur<l-.012)quad(cur,l-.012,.004,.07,.012,base);
   for(const w of ws){this.tag={k:'win',id:w.id};const x0=w.off*M,x1=(w.off+w.w)*M,y0=Math.max(.006,w.sill*M),y1=Math.min(H-.01,(w.sill+w.h)*M),fr=std(eve?0xe9e2d6:0xffffff),D=-.16;
    if(isDoor(w)){const dc=std(eve?0xd9cfc0:0xf1ece4),D2=-.06;quad(x0,x1,y0,y1,D2,dc);box(x0-.07,x0,y0,y1+.07,-.005,.018,fr);box(x1,x1+.07,y0,y1+.07,-.005,.018,fr);box(x0,x1,y1,y1+.07,-.005,.018,fr);const pw=x1-x0;for(const[a,b]of[[.12,.45],[.52,.92]])box(x0+pw*.16,x1-pw*.16,y0+(y1-y0)*a,y0+(y1-y0)*b,D2,D2+.008,dc);box(x1-.13,x1-.03,y0+.98,y0+1,D2,D2+.05,std(0x55575c,{metalness:.5,roughness:.3}));continue}
    quad(x0,x1,y0,y1,D,new THREE.MeshBasicMaterial({color:eve?0x7d90a8:0xe9f3fb}));
    const t=.05;box(x0,x1,y0,y0+t,D,D+.06,fr);box(x0,x1,y1-t,y1,D,D+.06,fr);box(x0,x0+t,y0,y1,D,D+.06,fr);box(x1-t,x1,y0,y1,D,D+.06,fr);const k=Math.max(1,Math.round((x1-x0)/.9));for(let q=1;q<k;q++){const m=x0+(x1-x0)*q/k;box(m-.03,m+.03,y0,y1,D,D+.06,fr)}if(w.type==='floor')box(x0,x1,y0+(y1-y0)*.36-.025,y0+(y1-y0)*.36+.025,D,D+.05,fr);
    // откосы: видны только изнутри
    const rv=(A,B2,C,E2,col)=>{const at=q=>[ax+ux*q[0]+nx*q[2],q[1],az+uz*q[0]+nz*q[2]],g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute([A,B2,C,A,C,E2].flatMap(at),3));G.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide})))};
    const c1=eve?new THREE.Color(Math.min(.8,lum*1.1),Math.min(.75,lum*1),Math.min(.7,lum*.85)):new THREE.Color(.86,.86,.86);rv([x0,y0,0],[x0,y1,0],[x0,y1,D],[x0,y0,D],c1);rv([x1,y0,0],[x1,y1,0],[x1,y1,D],[x1,y0,D],c1);rv([x0,y1,0],[x1,y1,0],[x1,y1,D],[x0,y1,D],c1);rv([x0,y0,0],[x1,y0,0],[x1,y0,D],[x0,y0,D],c1);
    if(w.sill>8)box(x0-.04,x1+.04,y0-.03,y0,-.02,.12,fr)}
   this.tag={k:'ceil'};
   // профиль по периметру
   const strip=(w,m,dy=.002)=>{const A=[ax+nx*.001,az+nz*.001],o=new THREE.Mesh(new THREE.PlaneGeometry(l,w),m);o.rotation.set(Math.PI/2,0,-Math.atan2(uz,ux)*-1,'XYZ');o.position.set(A[0]+ux*l/2+nx*w/2,H-dy,A[1]+uz*l/2+nz*w/2);G.add(o)};
   if(v.prof==='shadow')strip(.016,new THREE.MeshBasicMaterial({color:0x0c0c0e,side:THREE.DoubleSide}));
   else if(v.prof==='float')strip(.014,B.fl?emi(3.2):new THREE.MeshBasicMaterial({color:0xe6e6e6}));
   else box(0,l,H-.012,H-.0005,0,.01,std(0xffffff))}
  // предметы
  const blk=std(0x17181b,{roughness:.45}),wh0=std(0xffffff),off=new THREE.MeshBasicMaterial({color:eve?new THREE.Color(lum*.8+.02,lum*.75+.02,lum*.7+.02):0xf4f4f2}),cyl=(r,h,s=36,r2=r)=>new THREE.CylinderGeometry(r,r2,h,s);
  for(const o of v.items){this.tag={k:'item',id:o.id};const wht=o.b?blk:wh0,k=K[o.t],on=eve&&k.g&&!this.off.has(k.g),D=(o.d||k.d)*M,x=o.x*M,z=o.y*M;
   if(k.lin){const L=itemLen(o)*M,cx=(o.x1+o.x2)/2*M,cz=(o.y1+o.y2)/2*M,an=-Math.atan2(o.y2-o.y1,o.x2-o.x1),bx=(w,h,y,m,dz=0,len=L)=>{const q=add(new THREE.BoxGeometry(len,h,w),m,cx+Math.sin(an)*dz,y,cz+Math.cos(an)*dz);q.rotation.y=an;return q};
    if(o.t==='trin')bx(D,.006,H-.002,blk);else if(o.t==='tron')bx(D,.03,H-.015,blk);
    else if(k.g==='lines'){bx(D+.008,.004,H-.001,wht);bx(D,.006,H-.003,on?emi(3.4):off)}
    else if(o.t==='niche'){bx(D+.012,.004,H-.001,wht);bx(D,.006,H-.003,new THREE.MeshBasicMaterial({color:eve?(on?0x7a6a52:0x0d0d0f):0x9b9a98}));if(on)bx(.02,.004,H-.0085,emi(3),D*.32);bx(.012,.006,H-.008,blk)}
    else{bx(D,.018,H-.009,wht);bx(.007,.004,H-.019,blk,.013);bx(.007,.004,H-.019,blk,-.013)}continue}
   const dsk=(r,y,m,dx=0,dz=0)=>add(cyl(r,.004),m,x+dx,y,z+dz);
   switch(o.t){
   case'gx53':add(cyl(D/2+.008,.008),wht,x,H-.004,z);dsk(D/2-.006,H-.009,on?emi(3.6):off);if(on)glow(x,H-.03,z,.42,.4);break;
   case'surf':add(cyl(D/2,.09),wht,x,H-.045,z);dsk(D/2-.008,H-.091,on?emi(3.6):off);if(on)glow(x,H-.11,z,.42,.4);break;
   case'mr16':add(cyl(D/2,.008),wht,x,H-.004,z);dsk(D*.33,H-.009,blk);dsk(D*.25,H-.012,on?emi(3.6):off);if(on)glow(x,H-.03,z,.38,.4);break;
   case'dbl':{const g=new THREE.Group;g.position.set(x,0,z);g.rotation.y=-(o.r||0)*Math.PI/180;G.add(g);add(new THREE.BoxGeometry(.17,.01,.09),wht,0,H-.005,0,g);for(const s of[-.04,.04]){add(cyl(.032,.004),blk,s,H-.011,0,g);add(cyl(.024,.004),on?emi(3.6):off,s,H-.014,0,g)}if(on)glow(x,H-.04,z,.5,.4);break}
   case'chand':{const R=D/2,y=H-.42;add(cyl(.055,.03,32,.045),wht,x,H-.015,z);add(cyl(.006,.4,8),blk,x,H-.22,z);const t=add(new THREE.TorusGeometry(R,.011,10,64),blk,x,y,z);t.rotation.x=Math.PI/2;for(let i=0;i<3;i++){const a=i*Math.PI/3+(o.r||0)*Math.PI/180,s=add(cyl(.004,2*R,6),blk,x,y,z);s.rotation.set(Math.PI/2,0,a)}
     for(let i=0;i<6;i++){const a=i*Math.PI/3+(o.r||0)*Math.PI/180,X=x+Math.cos(a)*R,Z=z+Math.sin(a)*R;add(cyl(.016,.045,12),blk,X,y+.02,Z);add(new THREE.SphereGeometry(.036,20,14),on?emi(4):off,X,y+.072,Z);if(on)glow(X,y+.072,Z,.34,.42)}if(on)glow(x,y+.12,z,1.5,.16);break}
   case'pend':add(cyl(.045,.025),blk,x,H-.012,z);add(cyl(.003,.6,6),blk,x,H-.32,z);{const s=add(new THREE.SphereGeometry(D/2,36,18,0,Math.PI*2,0,Math.PI/2),std(0x1c1d20,{side:THREE.DoubleSide,roughness:.4}),x,H-.62-D/2,z);dsk(D/2-.012,H-.618-D/2,on?emi(3.4):off);if(on)glow(x,H-.66-D/2,z,.9,.35)}break;
   case'panel':{const g=new THREE.Group;g.position.set(x,0,z);g.rotation.y=-(o.r||0)*Math.PI/180;G.add(g);add(new THREE.BoxGeometry(D,.012,D),wht,0,H-.006,0,g);add(new THREE.BoxGeometry(D-.03,.004,D-.03),on?emi(2.4):off,0,H-.0135,0,g);break}
   case'trl':add(cyl(.012,.05,12),blk,x,H-.04,z);add(cyl(D/2,.11),blk,x,H-.115,z);dsk(D/2-.008,H-.171,on?emi(3.6):off);if(on)glow(x,H-.19,z,.4,.4);break;
   case'vent':add(cyl(D/2,.012),wht,x,H-.006,z);for(let i=-3;i<=3;i++){const w=Math.sqrt(1-(i/4)**2)*D*.8;add(new THREE.BoxGeometry(w,.003,.004),blk,x,H-.013,z+i*D*.11)}break;
   case'fire':add(cyl(D/2,.02),wht,x,H-.01,z);add(cyl(D*.36,.02,32,D*.28),wht,x,H-.03,z);add(new THREE.SphereGeometry(.004,8,8),emi(1.5,[1,.1,.1]),x+D*.3,H-.022,z);break;
   case'pipe':add(cyl(D/2,H,20),std(0xb9bcc4,{metalness:.2}),x,H/2,z);add(cyl(D/2+.02,.008),wht,x,H-.004,z);break}}
 }
 snap(w,h){const s=[this.w,this.h,this.dpr];this.w=0;this.size(w,h,1);if(this.q){cancelAnimationFrame(this.q);this.q=0}this.now();const u=this.el.toDataURL('image/jpeg',.9);this.w=0;if(s[0])this.size(...s);return u}
}
