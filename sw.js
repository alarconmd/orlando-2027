/* Service Worker · Orlando 2027 — actualización fresca + fallback 100% offline */
const CACHE = "orlando2027-v1200-clear-family-guide";
const SHELL = ["./","./index.html","./styles.css","./data.js","./app.js","./manifest.json","./icon.svg"];
/* reload evita que una versión nueva del SW vuelva a llenar su caché con assets viejos del caché HTTP. */
const fresh = input => fetch(input, {cache:"reload"});
self.addEventListener("install", e=>{
  e.waitUntil(
    caches.open(CACHE)
      .then(c=>c.addAll(SHELL.map(url=>new Request(url,{cache:"reload"}))))
      .then(()=>self.skipWaiting())
  );
});
self.addEventListener("activate", e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch", e=>{
  if(e.request.method!=="GET") return;
  const url = new URL(e.request.url);
  if(url.origin!==location.origin) return;
  /* Navegación: red primero para no mostrar una versión vieja; caché solo si falla la red. */
  if(e.request.mode==="navigate"){
    e.respondWith(
      fresh(e.request).then(res=>{
        if(res.ok){
          const a = res.clone(), b = res.clone();
          caches.open(CACHE).then(c=>Promise.all([c.put(e.request,a),c.put("./index.html",b)]));
        }
        return res;
      }).catch(()=>caches.match(e.request).then(hit=>hit||caches.match("./index.html")))
    );
    return;
  }
  /* Assets: respuesta inmediata si existe, pero siempre revalida saltándose el caché HTTP. */
  e.respondWith(
    caches.match(e.request).then(hit=>{
      const updated = fresh(e.request).then(res=>{
        if(res.ok){
          const copy = res.clone();
          caches.open(CACHE).then(c=>c.put(e.request,copy));
        }
        return res;
      }).catch(()=>hit||caches.match("./index.html"));
      return hit || updated;
    })
  );
});
