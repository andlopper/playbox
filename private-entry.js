(()=>{
"use strict";
// Configure only the verified public URL of the protected server function. Never store a password here.
const PRIVATE_ENTRY="https://ctftvhlqeqipyauduwxi.supabase.co/functions/v1/playbox-private";
let taps=0,last=0;
const logo=document.getElementById("playboxLogo");
if(!logo)return;
let privateHtml=null,frame=null;
function showHome(){document.getElementById("home")?.click();}
function openPrivate(){
 if(!privateHtml||frame)return;
 const main=document.querySelector("main"),overflow=document.body.style.overflow;
 const board=document.createElement("iframe");
 board.title="Jogo reservado";
 board.allow="screen-wake-lock";
 board.style.cssText="position:fixed;inset:0;width:100%;height:100%;height:100dvh;border:0;background:#17152b;z-index:1000";
 frame=board;
 const close=()=>{if(frame!==board)return;board.remove();frame=null;document.body.style.overflow=overflow;if(main)main.inert=false;showHome();document.getElementById("g-private")?.focus();};
 board.addEventListener("load",()=>{
  try{const doc=board.contentDocument;if(!doc)return;
   doc.addEventListener("click",event=>{
    const link=event.target?.closest?.("a[href]");if(!link)return;
    const url=new URL(link.href);
    if(url.origin===window.location.origin&&(url.pathname==="/playbox/"||url.pathname==="/playbox/index.html")){event.preventDefault();close();}
    else if(url.origin===window.location.origin&&url.pathname==="/playbox/privacy.html"){link.target="_blank";link.rel="noopener noreferrer";}
   },true);
  }catch{}
 });
 board.srcdoc=privateHtml;
 if(main)main.inert=true;
 document.body.style.overflow="hidden";
 document.body.append(board);
 board.focus();
}
function unlock(html){
 const title=html.match(/<title>PlayBox\s*—\s*([^<]+)<\/title>/i)?.[1]?.trim()||"Jogo reservado";
 privateHtml=html;
 window.PlayBoxPrivate=Object.freeze({title,open:openPrivate});
}
function login(){
 if(privateHtml){showHome();return;}
 if(!PRIVATE_ENTRY){window.alert("Área reservada indisponível.");return;}
 let url;try{url=new URL(PRIVATE_ENTRY);if(url.protocol!=="https:"||!url.hostname.endsWith(".supabase.co")||url.pathname!=="/functions/v1/playbox-private"||url.search||url.hash)throw Error();}catch{return;}
 if(document.getElementById("privateLogin"))return;
 const dlg=document.createElement("dialog");dlg.id="privateLogin";
 dlg.style.cssText="width:min(90%,360px);border:1px solid #45415f;border-radius:20px;background:#24213c;color:#fff;padding:20px;box-shadow:0 10px 40px #0009";
 dlg.innerHTML='<form id="privateForm"><h2>Área reservada</h2><label for="privatePassword">Senha</label><input id="privatePassword" type="password" autocomplete="off" maxlength="1024" required><p id="privateError" role="status" class="notice"></p><button class="full" type="submit">Entrar</button><button class="full secondary" id="privateCancel" type="button">Cancelar</button></form>';
 document.body.append(dlg);const form=dlg.querySelector("form"),input=dlg.querySelector("input"),msg=dlg.querySelector("#privateError"),submit=dlg.querySelector("[type=submit]");
 let controller=null;
 dlg.querySelector("#privateCancel").onclick=()=>dlg.close();
 dlg.addEventListener("close",()=>{controller?.abort();input.value="";dlg.remove();},{once:true});
 form.onsubmit=async e=>{e.preventDefault();if(controller)return;controller=new AbortController();const password=input.value;input.value="";submit.disabled=true;msg.textContent="";
 try{const response=await fetch(url.href,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password}),cache:"no-store",credentials:"omit",redirect:"error",signal:controller.signal});if(!response.ok){msg.textContent=response.status===401?"Senha incorreta.":response.status===429?"Muitas tentativas. Aguarde cinco minutos.":"Área reservada indisponível.";return;}
 const data=await response.json();if(typeof data.html!=="string"||!data.html.startsWith("<!doctype html>"))throw Error("Invalid payload");unlock(data.html);dlg.close();showHome();
 }catch(err){if(err?.name!=="AbortError")msg.textContent="Não foi possível acessar a área reservada.";}finally{controller=null;submit.disabled=false;}}
 dlg.showModal();input.focus();
}
logo.addEventListener("click",()=>{const now=Date.now();if(now-last>3000)taps=0;last=now;if(++taps===5){taps=0;login();}});
})();