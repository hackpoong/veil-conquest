const C='cover-conquest-app-b945d9f84c',F=["./","icon-192.png","icon-512.png","index.html","manifest.webmanifest","assets/index-BiDShwLD.css","assets/index-CEfjZoy-.js","assets/ort-wasm-simd-threaded.asyncify-AkdHdxrx.wasm","cloth/leg1.jpg","cloth/leg2.jpg","cloth/skirt1.jpg","cloth/skirt2.jpg","cloth/sleeve1.jpg","cloth/sleeve2.jpg","cloth/torso1.jpg","cloth/torso2.jpg"];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('cover-conquest-app-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/models/'))return;
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.match('./',{ignoreSearch:true})));return}
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
