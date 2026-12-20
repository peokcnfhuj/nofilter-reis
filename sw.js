self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||e.request.url.includes("aihorde.net"))return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
self.addEventListener("install",e=>{e.waitUntil(caches.open("nofilter-v1").then(c=>c.addAll(["./","index.html","manifest.webmanifest"])));self.skipWaiting()});
