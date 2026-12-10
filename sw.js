"use strict";
const VERSION="diet-record-v27";
const CORE=["./","index.html","style.css?v=27","model.js?v=27","storage.js?v=27","app.js?v=27","import.js?v=27","manifest.json","assets/app-icon-180.png","assets/app-icon-192.png","assets/app-icon-512.png"];
const bust=url=>url+(url.includes("?")?"&":"?")+"sw="+VERSION;
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(VERSION).then(cache=>Promise.all(CORE.map(url=>
    fetch(bust(url)).then(response=>{
      if(!response.ok)throw new Error("precache failed: "+url);
      return cache.put(url,response);
    })
  ))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys()
    .then(keys=>Promise.all(keys.filter(key=>key!==VERSION).map(key=>caches.delete(key))))
    .then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET")return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin||url.pathname.startsWith("/api/"))return;
  const navigation=request.mode==="navigate";
  event.respondWith(caches.open(VERSION).then(cache=>{
    const lookup=navigation?cache.match("index.html"):cache.match(request);
    return lookup.then(hit=>{
      if(hit)return hit;
      return fetch(request).then(response=>{
        if(response.ok){
          const copy=response.clone();
          const key=navigation?"index.html":request;
          event.waitUntil(cache.put(key,copy).catch(()=>{}));
        }
        return response;
      });
    });
  }));
});
