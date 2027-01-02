const F=['./','index.html','logo.png','icon.png','pozadie.jpg','app.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('app').then(c=>c.addAll(F)))});
self.addEventListener('fetch',e=>{if(new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{const k=r.clone();if(r.ok)caches.open('app').then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
