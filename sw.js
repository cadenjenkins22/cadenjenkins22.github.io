/* Keeps LTR on the phone so it opens with no service. */
const V="ltr-202612080728-43a504";
const CORE=["./","index.html","app.enc","manifest.webmanifest","icon-180.png","icon-512.png","kb.enc","sq/brotli_wasm.js","sq/brotli_wasm_bg.wasm"];
const LIB="https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.89/lib/index.js";
self.addEventListener("install",e=>{e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(CORE);try{await c.add(new Request(LIB,{mode:"cors"}))}catch(_){}await self.skipWaiting()})())});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("ltr-")&&k!==V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;
  const u=new URL(req.url);
  const mine=u.origin===location.origin,lib=u.href===LIB;
  if(!mine&&!lib)return;
  e.respondWith((async()=>{
    const c=await caches.open(V);
    const hit=await c.match(req,{ignoreSearch:true})||(req.mode==="navigate"?await c.match("./"):null);
    const net=fetch(req).then(r=>{if(r&&r.ok)c.put(req,r.clone());return r}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}
    return (await net)||Response.error();
  })());
});
