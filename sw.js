// Açılan sayfaları önbelleğe alır: bir kez bakılan sayfa internetsiz de açılır.
const C='hap-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','ikon-180.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.includes('/img/'))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const k=res.clone();caches.open(C).then(c=>c.put(e.request,k));return res})));
  else e.respondWith(fetch(e.request).then(res=>{const k=res.clone();caches.open(C).then(c=>c.put(e.request,k));return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
