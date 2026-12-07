const V="uaf-flyers-v2",A=["./","index.html","logo.png","icon-192.png","icon-512.png","manifest.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||r.url.includes("script.google"))return;
e.respondWith(fetch(r).then(n=>{const c=n.clone();caches.open(V).then(h=>h.put(r,c));return n}).catch(()=>caches.match(r)))});
