const root=self.registration.scope;
const cacheName='duet-player-'+new URL(root).pathname+'-c5ff1baeed2cf8b2';
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const r=await fetch(root+'join.html?rev='+cacheName.slice(-16),{cache:'no-store'});
 if(!r.ok||!(await r.clone().text()).includes('function startQuick('))throw Error('unexpected page');
 await(await caches.open(cacheName)).put(root,r);await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 for(const k of await caches.keys())if(k.startsWith('duet-player-'+new URL(root).pathname+'-')&&k!==cacheName)await caches.delete(k)
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||e.request.mode!=='navigate'||![root,root+'index.html',root+'join.html'].includes(u.origin+u.pathname))return;
 e.respondWith((async()=>await(await caches.open(cacheName)).match(root)||fetch(e.request))())
});
