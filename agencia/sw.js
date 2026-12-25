self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
const APP='https://claude.ai/artifact/MJTXyFcEN4bqeGASC9WWwZ';
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}
 e.waitUntil(registration.showNotification(d.title||'AGENCIA by Valeria',{body:d.body||'Tienes pendientes por revisar.',icon:'icon-192.png',badge:'badge-96.png',tag:'agencia',renotify:true,data:{url:APP}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow(APP))});
