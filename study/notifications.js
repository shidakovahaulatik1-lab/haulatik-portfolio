// Keep the installed app available without connecting notifications.
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(()=>navigator.serviceWorker.ready).then(async registration=>{try{const subscription=await registration.pushManager?.getSubscription();if(subscription)await subscription.unsubscribe();}catch{}}).catch(()=>{});
