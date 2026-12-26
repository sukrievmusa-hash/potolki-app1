// Собирает две версии:
//   dist/index.html  один файл без сервера, данные на устройстве
//   docs/            сайт для GitHub Pages: вход, обмен с сервером, установка на телефон
import {build} from 'esbuild';import fs from 'fs';import {createHash} from 'crypto';
const KK=fs.readFileSync('src/kk.txt','utf8').trim().split('\n').map(l=>l.split('|'));   // казахский словарь
const uri=n=>'data:image/png;base64,'+fs.readFileSync('src/'+n).toString('base64');
const bundle=async(cloud,logo)=>(await build({define:{__CLOUD__:JSON.stringify(cloud),__LOGO__:JSON.stringify(logo),__KK__:JSON.stringify(KK)},entryPoints:['src/app.js'],bundle:true,minify:true,format:'iife',write:false,target:'es2021',legalComments:'none',charset:'utf8',nodePaths:['node_modules']})).outputFiles[0].text;
const font=n=>`node_modules/@fontsource-variable/manrope/files/manrope-${n}-wght-normal.woff2`;
const RANGE={'cyrillic-ext':'U+0492-0493,U+049A-049B,U+04A2-04A3,U+04AE-04AF,U+04BA-04BB,U+04D8-04D9,U+04E8-04E9',cyrillic:'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116',latin:'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+20B8'};
const css=src=>Object.entries(RANGE).map(([n,r])=>`@font-face{font-family:Manrope;font-weight:200 800;font-display:swap;src:url(${src(n)}) format('woff2');unicode-range:${r}}`).join('')+fs.readFileSync('src/style.css','utf8');
const TITLE='Натяжные потолки: замер, 3D и КП',HEAD=`<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#ffffff"><title>${TITLE}</title>`;

const one=(await bundle(null,uri('logo.png'))).replace(/<\/script/gi,'<\\/script');
fs.mkdirSync('dist',{recursive:true});
fs.writeFileSync('dist/index.html',`<!DOCTYPE html><html lang="ru"><head>${HEAD}<link rel="icon" href="${uri('logo-64.png')}"><meta name="claude:search" content="Приложение для мастеров натяжных потолков. План комнаты с размерами и окнами, расстановка светильников, треков и световых линий, 3D-просмотр днём и вечером, коммерческое предложение с ценой и PDF, ведомость материалов. Тёмная и светлая тема, медные кнопки, похоже на CAD-планировщик комнаты."><style>${css(n=>'data:font/woff2;base64,'+fs.readFileSync(font(n)).toString('base64'))}</style></head><body><div id="app"></div><script>${one}</script></body></html>`);

const cfg=JSON.parse(fs.readFileSync(process.env.CLOUD||'cloud.json','utf8')),out=process.env.OUT||'docs';
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out+'/icons',{recursive:true});
const files={'app.js':await bundle(cfg,uri('logo.png')),'style.css':css(n=>`manrope-${n}.woff2`)};
for(const n in RANGE)files[`manrope-${n}.woff2`]=fs.readFileSync(font(n));
for(const n of fs.readdirSync('icons'))files['icons/'+n]=fs.readFileSync('icons/'+n);
files['manifest.webmanifest']=JSON.stringify({id:'./',name:TITLE,short_name:'Потолки',description:'Замер, свет, 3D и коммерческое предложение по натяжным потолкам',lang:'ru',start_url:'./',scope:'./',display:'standalone',background_color:'#f3efe9',theme_color:'#ffffff',icons:[{src:'icons/192.png',sizes:'192x192',type:'image/png'},{src:'icons/512.png',sizes:'512x512',type:'image/png'},{src:'icons/maskable-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]});
const csp=`default-src 'self';script-src 'self';style-src 'self' 'unsafe-inline';img-src 'self' data: blob:;font-src 'self';connect-src 'self' ${cfg.url} https://api.telegram.org;object-src 'none';base-uri 'none';form-action 'self'`;
const v=createHash('sha256').update(csp);for(const k in files)v.update(k).update(files[k]);const ver=v.digest('hex').slice(0,10);
files['index.html']=`<!DOCTYPE html><html lang="ru"><head>${HEAD}<meta http-equiv="Content-Security-Policy" content="${csp}"><meta name="referrer" content="no-referrer"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icons/64.png"><link rel="apple-touch-icon" href="icons/apple-180.png"><meta name="apple-mobile-web-app-title" content="Потолки"><link rel="stylesheet" href="style.css?v=${ver}"></head><body><div id="app"></div><noscript>Включите JavaScript, чтобы открыть приложение.</noscript><script src="app.js?v=${ver}"></script></body></html>`;
const shell=['./',`app.js?v=${ver}`,`style.css?v=${ver}`,...Object.keys(RANGE).map(n=>`manrope-${n}.woff2`),'manifest.webmanifest','icons/64.png','icons/192.png'];
files['sw.js']=`// Держит приложение доступным без сети. Запросы к серверу не трогает.
const N='potolki-app-',C=N+'${ver}',F=${JSON.stringify(shell)};
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(N)&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(registration.scope))return;
 e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request)).then(r=>r||fetch(e.request)))});
`;
files['.nojekyll']='';
for(const k in files)fs.writeFileSync(`${out}/${k}`,files[k]);
console.log('dist',fs.statSync('dist/index.html').size,'| '+out,ver);
