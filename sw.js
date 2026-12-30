// Seite: zuerst Netz (immer neuste Fassung), sonst Speicher. Bilder: zuerst Speicher.
const C="kraftplan-2",BILDER=["bilder/barbell-deadlift-0.jpg", "bilder/barbell-deadlift-1.jpg", "bilder/chin-up-0.jpg", "bilder/chin-up-1.jpg", "bilder/dumbbell-bench-press-0.jpg", "bilder/dumbbell-bench-press-1.jpg", "bilder/dumbbell-floor-press-0.jpg", "bilder/dumbbell-floor-press-1.jpg", "bilder/farmers-walk-0.jpg", "bilder/farmers-walk-1.jpg", "bilder/front-squat-clean-grip-1.jpg", "bilder/goblet-squat-0.jpg", "bilder/goblet-squat-1.jpg", "bilder/hyperextensions-back-extensions-0.jpg", "bilder/hyperextensions-back-extensions-1.jpg", "bilder/one-arm-dumbbell-row-0.jpg", "bilder/one-arm-dumbbell-row-1.jpg", "bilder/power-clean-1.jpg", "bilder/pullups-0.jpg", "bilder/pullups-1.jpg", "bilder/pushups-0.jpg", "bilder/pushups-1.jpg", "bilder/romanian-deadlift-0.jpg", "bilder/romanian-deadlift-1.jpg", "bilder/split-squat-with-dumbbells-0.jpg", "bilder/split-squat-with-dumbbells-1.jpg", "bilder/standing-military-press-0.jpg", "bilder/standing-military-press-1.jpg", "bilder/zercher-squats-0.jpg", "bilder/zercher-squats-1.jpg"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.json","icon-180.png","licht.jpg",...BILDER])))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("kraftplan-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
if(u.pathname.includes("/bilder/")){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));return}
if(e.request.mode!=="navigate"&&!u.pathname.endsWith("/index.html"))return e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
const netz=fetch(u.href,{cache:"no-cache"}).then(async r=>{if(r.ok)await(await caches.open(C)).put("./",r.clone());return r});
const alt=()=>caches.match("./");
e.waitUntil(netz.catch(()=>{}));
e.respondWith(Promise.race([netz,new Promise((_,n)=>setTimeout(n,4000))]).catch(async()=>await alt()||netz))});
