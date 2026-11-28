(()=>{
"use strict";
// The private endpoint must provide server-side authentication before serving game files.
// Leave empty until a protected HTTPS deployment has been verified.
const PRIVATE_ENTRY="";
let taps=0,last=0;
const logo=document.getElementById("playboxLogo");
if(!logo)return;
function activate(){const now=Date.now();if(now-last>3000)taps=0;last=now;if(++taps!==5)return;taps=0;if(!PRIVATE_ENTRY){window.alert("Área reservada indisponível.");return;}const url=new URL(PRIVATE_ENTRY);if(url.protocol!=="https:")return;window.location.assign(url.href);}
logo.addEventListener("click",activate);
})();