import {readFileSync} from "node:fs";
async function verifyPrivate(source){
 const passed=[],assert=(v,m)=>{if(!v)throw Error(m);passed.push(m);};
 let clicks=0,dialog=null,frame=null,status=401,body=null,linkListener,load;
 const html="<!doctype html><html><head><title>PlayBox — Jogo reservado teste</title></head></html>";
 const win={location:{origin:"https://andlopper.github.io"}};
 const main={inert:false},logo={addEventListener:(name,cb)=>logo.tap=cb},home={click:()=>clicks++},game={focus(){}};
 const doc={getElementById:id=>({"playboxLogo":logo,"home":home,"privateLogin":dialog,"g-private":game})[id],querySelector:()=>main,body:{style:{overflow:""},append(el){if(el.kind==="dialog")dialog=el;else frame=el;}}};
 doc.createElement=kind=>{
  if(kind==="iframe")return {kind,style:{},focus(){},remove(){frame=null},addEventListener:(name,fn)=>{if(name==="load")load=fn;},contentDocument:{addEventListener:(n,fn)=>{linkListener=fn;}}};
  const input={value:"",focus(){}},form={},msg={},submit={},cancel={};let close;return {kind,input,form,msg,submit,style:{},querySelector:selector=>({"form":form,"input":input,"#privateError":msg,"[type=submit]":submit,"#privateCancel":cancel})[selector],addEventListener:(n,f)=>{if(n==="close")close=f},showModal(){},close(){close?.()},remove(){dialog=null}};
 };
 class Controller{constructor(){this.signal={}}abort(){}}
 const fetch=async(u,o)=>{body=JSON.parse(o.body);return {status,ok:status===200,json:async()=>({html})}};
 new Function("document","window","fetch","AbortController","URL","Date",source)(doc,win,fetch,Controller,URL,{now:()=>10000});
 const tap=()=>{for(let i=0;i<5;i++)logo.tap()};tap();assert(dialog&&!win.PlayBoxPrivate,"hidden gesture opens login");
 dialog.input.value="wrong";await dialog.form.onsubmit({preventDefault(){}});assert(!win.PlayBoxPrivate&&!frame&&dialog.msg.textContent==="Senha incorreta.","invalid password never unlocks");
 status=200;dialog.input.value="unchanged";await dialog.form.onsubmit({preventDefault(){}});assert(body.password==="unchanged"&&win.PlayBoxPrivate.title==="Jogo reservado teste","successful authentication unlocks server title");
 assert(!frame&&!dialog&&clicks===1,"login returns to home without launching");
 win.PlayBoxPrivate.open();assert(frame?.srcdoc===html&&main.inert&&doc.body.style.overflow==="hidden","explicit selection loads board");
 load();let prevented=false;linkListener({target:{closest:()=>({href:"https://andlopper.github.io/playbox/"})},preventDefault(){prevented=true}});assert(prevented&&!frame&&!main.inert&&win.PlayBoxPrivate&&clicks===2,"return to home preserves session unlock");
 win.PlayBoxPrivate.open();assert(frame?.srcdoc===html,"can reopen without password");return passed;
}
console.log((await verifyPrivate(readFileSync(new URL("./private-entry.js",import.meta.url),"utf8"))).map(x=>"PASS "+x).join("\n"));
