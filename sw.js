const C='cards-v4',F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(async c=>{
    const old=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok&&!r.redirected)c.put(e.request.url,r.clone());return r});
    if(old){e.waitUntil(net.catch(()=>{}));return old}
    return net;
  }));
});
