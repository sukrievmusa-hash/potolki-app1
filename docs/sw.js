// Держит приложение доступным без сети. Запросы к серверу не трогает.
const N='potolki-app-',C=N+'97e69e69fd',F=["./","app.js?v=97e69e69fd","style.css?v=97e69e69fd","manrope-cyrillic-ext.woff2","manrope-cyrillic.woff2","manrope-latin.woff2","manifest.webmanifest","icons/64.png","icons/192.png"];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(N)&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(registration.scope))return;
 e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request)).then(r=>r||fetch(e.request)))});
