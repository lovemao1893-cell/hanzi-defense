const prefix='hanzi-'+self.registration.scope+'-', cacheName=prefix+'5b4398e608f8b107';
const files=['index.html','manifest.json','icons/180.png','icons/192.png','icons/512.png'];
const home=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 const url=new URL(r.url);url.search='';
 const key=url.href===self.registration.scope?home:url.href;
 e.respondWith(caches.open(cacheName).then(async c=>(await c.match(key))||fetch(r)))
});
