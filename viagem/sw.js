// Página movida para /viagem/. Remove só a cópia deste endereço antigo e se desinstala.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open('viagem-v1');for(const r of await c.keys())if(r.url.includes('/Felipe-Ribas_Testes/viagem/'))await c.delete(r);await self.registration.unregister()})()));
