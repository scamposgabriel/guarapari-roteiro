const cacheName='guarapari-v3';
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(['./','./index.html','./app.js','./app.webmanifest','./icon.png','./icon-512.png']))));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(cacheName).then(cache=>cache.put(event.request,copy)))}return response}).catch(()=>caches.match(event.request,{ignoreSearch:true}).then(value=>value||(event.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
