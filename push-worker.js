self.addEventListener('push',event=>{
 const {title='비행 일정',body='운항 정보를 확인해 주세요.'}=event.data?.json() ?? {};
 event.waitUntil(self.registration.showNotification(title,{body,icon:'./icon-192.png?v=4'}));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 const url=self.registration.scope;
 event.waitUntil((async()=>{
   const windows=await clients.matchAll({type:'window',includeUncontrolled:true});
   const existing=windows.find(client=>client.url.startsWith(url));
   if(existing)await existing.focus();
   else await clients.openWindow(url);
 })());
});
