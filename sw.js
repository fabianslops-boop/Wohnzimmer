const name='wohnzimmer-offline-v1'
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./','./icon-180.png','./icon-192.png','./icon-512.png','./app.webmanifest'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
  const cache=await caches.open(name),key=e.request.mode==='navigate'?'./':e.request
  try{
   const r=await fetch(e.request)
   if(r.ok&&e.request.mode==='navigate')await cache.put(key,r.clone()).catch(()=>{})
   return r
  }catch{return await cache.match(key)||Response.error()}
 })())
})
