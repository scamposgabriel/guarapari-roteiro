const cacheName='guarapari-v17';
const shell=['./','./index.html','./app.js','./app.webmanifest','./icon.png','./icon-512.png','./looks/look_01.jpg','./looks/look_02.jpg','./looks/look_03.jpg','./looks/look_04.jpg','./looks/look_05.jpg','./looks/look_06.jpg','./looks/look_07.jpg','./looks/look_08.jpg','./looks/look_09.jpg','./looks/look_10.jpg','./looks/look_11.jpg','./looks/look_12.jpg','./looks/look_13.jpg'];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(shell)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('guarapari-')&&key!==cacheName).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 event.respondWith(fetch(request).catch(async()=>{
  const cache=await caches.open(cacheName);
  return await cache.match(request,{ignoreSearch:true})||
   (request.mode==='navigate'?await cache.match('./index.html'):null)||Response.error();
 }));
});

