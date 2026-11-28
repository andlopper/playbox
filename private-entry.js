(()=>{
"use strict";
// Configure only the verified public URL of the protected server function. Never store a password here.
const PRIVATE_ENTRY="https://ctftvhlqeqipyauduwxi.supabase.co/functions/v1/playbox-private";
let taps=0,last=0;
const logo=document.getElementById("playboxLogo");
if(!logo)return;
function login(){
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
 const data=await response.json();if(typeof data.html!=="string"||!data.html.startsWith("<!doctype html>"))throw Error("Invalid payload");const pageUrl=URL.createObjectURL(new Blob([data.html],{type:"text/html;charset=utf-8"}));window.location.replace(pageUrl);
 }catch(err){if(err?.name!=="AbortError")msg.textContent="Não foi possível acessar a área reservada.";}finally{controller=null;submit.disabled=false;}}
 dlg.showModal();input.focus();
}
logo.addEventListener("click",()=>{const now=Date.now();if(now-last>3000)taps=0;last=now;if(++taps===5){taps=0;login();}});
})();