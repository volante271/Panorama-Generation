// Aplikace funguje i bez internetu; mapové podklady, které už byly vidět, zůstanou uložené.
const APP=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('app').then(c=>c.addAll(APP)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(u.origin===location.origin)e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open('app').then(k=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))));
  else if(/tile\.open(streetmap|topomap)\.org$/.test(u.host))e.respondWith(caches.open('map').then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.ok){c.put(e.request,r.clone());if(Math.random()<.02){const k=await c.keys();if(k.length>3000)for(const x of k.slice(0,500))c.delete(x)}}return r}))});
