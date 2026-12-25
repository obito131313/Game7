const C='game-v2';
const MP='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
const FILES=['./','index.html','worker.js','manifest.json','icon-192.png','icon-512.png',
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
  MP+'/vision_bundle.mjs',MP+'/wasm/vision_wasm_internal.js',MP+'/wasm/vision_wasm_internal.wasm',
  'https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request;
  if(q.method!=='GET')return;
  const own=q.url.startsWith(self.location.origin);
  const saved=()=>caches.match(q,{ignoreSearch:own,ignoreVary:true});
  if(own)e.respondWith(fetch(q).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(q,c))}return r}).catch(async()=>await saved()||Response.error()));
  else if(FILES.includes(q.url))e.respondWith(saved().then(r=>r||fetch(q)));
});
