// Lets the journal open without signal: always asks for the newest copy, and uses the saved one only when offline.
const C='journal-v1',F=['./','config.js','caveat-700.woff2','patrick-hand.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
 const k=u.origin+u.pathname;
 e.respondWith(fetch(u.origin+u.pathname+u.search,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(s=>s.put(k,c)))}return r}).catch(()=>caches.match(k).then(r=>r||Response.error())))});
