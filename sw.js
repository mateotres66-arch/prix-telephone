// Offline: network first, always revalidated (so a reload never shows an older version), cached copy when there is no internet.
// Same-origin only: Supabase calls are never cached.
// Fichier clients lives on the same origin: only this app's own caches are ever deleted.
const C='prix-telephone-v10',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','supabase.js','catalogue.js','utopya.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('prix-telephone-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r})
  .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))));
});
