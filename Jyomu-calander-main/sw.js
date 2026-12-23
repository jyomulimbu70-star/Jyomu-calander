const C='v6',F=["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "s0.webp", "s1.webp", "s2.webp", "s3.webp", "s4.webp", "s5.webp", "s6.webp", "s7.webp", "s8.webp", "s9.webp", "s10.webp", "s11.webp", "s12.webp", "s13.webp", "s14.webp", "s15.webp"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(Promise.all(['v1','v2','v3','v4','v5'].map(k=>caches.delete(k)))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request))));
