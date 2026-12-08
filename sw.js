const C='spatio-v1',A=['./','index.html','painel.html','dados.js','config.js','logo.png','manifest.webmanifest','icon-192.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('spatio-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C);const salvo=()=>c.match(e.request,{ignoreSearch:true});
 try{const r=await Promise.race([fetch(e.request),new Promise((_,n)=>setTimeout(n,4000))]);if(r.ok&&!u.search)c.put(e.request,r.clone());return r}
 catch{return await salvo()||(e.request.mode==='navigate'&&await c.match('index.html'))||fetch(e.request)}})())});
