const root=self.registration.scope;
const cacheName='duet-player-'+new URL(root).pathname+'-950cfca78b0d2c91';
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const r=await fetch(root,{cache:'no-store'});
 if(!r.ok||!(await r.clone().text()).includes('manualPair'))throw Error('unexpected page');
 await(await caches.open(cacheName)).put(root,r);await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 for(const k of await caches.keys())if(k.startsWith('duet-player-'+new URL(root).pathname+'-')&&k!==cacheName)await caches.delete(k)
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||e.request.mode!=='navigate'||![root,root+'index.html'].includes(u.origin+u.pathname))return;
 e.respondWith((async()=>await(await caches.open(cacheName)).match(root)||fetch(e.request))())
});
