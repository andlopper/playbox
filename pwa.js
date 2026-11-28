(()=>{"use strict";const button=document.getElementById("installPlayBox");let pending=null;
window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();pending=event;if(button)button.hidden=false;});
window.addEventListener("appinstalled",()=>{pending=null;if(button)button.hidden=true;});
if(button)button.onclick=async()=>{if(!pending)return;const prompt=pending;pending=null;button.hidden=true;try{await prompt.prompt();await prompt.userChoice;}catch{}};
if("serviceWorker" in navigator&&window.isSecureContext){const start=()=>navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(r=>r.update()).catch(err=>console.warn("PlayBox PWA:",err));if(document.readyState==="complete")start();else window.addEventListener("load",start,{once:true});}
})();