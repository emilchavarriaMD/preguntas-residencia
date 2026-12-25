// Guarda la app para usarla sin internet. La versión cambia sola con hacer_app.py
const N='preguntas-residencia-',V=N+'16b83b4559a7',F=["./", "preguntas.json", "tarjetas.json", "plan.json", "dias.json", "manifest.webmanifest", "icono-180.png", "icono-192.png", "icono-512.png"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(N)&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
