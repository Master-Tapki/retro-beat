const CACHE_NAME='retrobeat-v2';
const ASSETS=['/','/index.html','/winamp.css','/script.js','/manifest.json','/icons/icon-192.png','/icons/icon-512.png'];
self.addEventListener('install',event=>{
event.waitUntil(
caches.open(CACHE_NAME)
.then(cache=>cache.addAll(ASSETS).catch(()=>{}))
.then(()=>self.skipWaiting())
);
});
self.addEventListener('activate',event=>{
event.waitUntil(
caches.keys().then(keys=>
Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))
).then(()=>self.clients.claim())
);
});
self.addEventListener('fetch',event=>{
const {request}=event;
if(request.method!=='GET')return;
const url=new URL(request.url);
if(url.hostname==='api.jamendo.com'||url.hostname.includes('somafm')||url.hostname.includes('radioparadise')||url.hostname.includes('radio-browser')||request.destination==='audio'){
event.respondWith(fetch(request).catch(()=>caches.match(request)));
return;
}
event.respondWith(
caches.match(request).then(cached=>{
if(cached)return cached;
return fetch(request).then(response=>{
if(response&&response.status===200&&response.type==='basic'){
const clone=response.clone();
caches.open(CACHE_NAME).then(cache=>cache.put(request,clone));
}
return response;
}).catch(()=>cached);
})
);
});
