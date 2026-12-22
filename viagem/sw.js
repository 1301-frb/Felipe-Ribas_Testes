// Guarda a página (cifrada) no aparelho. Tenta a rede por 4 s; se falhar ou demorar, abre a cópia salva.
const C='viagem-v1', FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))); self.skipWaiting(); });
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('viagem-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ const u=new URL(e.request.url); if(e.request.method!=='GET'||u.origin!==location.origin) return;
  const key=e.request.mode==='navigate'?'./':e.request;
  const net=fetch(e.request.url,{cache:'no-store'}).then(async r=>{ if(r.ok) await (await caches.open(C)).put(key,r.clone()); return r; });
  e.waitUntil(net.catch(()=>{}));
  e.respondWith((async()=>{ const hit=await caches.match(key); if(!hit) return net;
    return Promise.race([net.then(r=>r.ok?r:hit).catch(()=>hit), new Promise(s=>setTimeout(()=>s(hit),4000))]); })()); });
