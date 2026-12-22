import {preview} from "vite";
import {spawn} from "node:child_process";
import {mkdtempSync} from "node:fs";
import {tmpdir} from "node:os";
import {setTimeout as sleep} from "node:timers/promises";
const server=await preview({configFile:false,preview:{host:"127.0.0.1",port:4198,strictPort:true}});
const chrome=spawn("C:/Program Files/Google/Chrome/Application/chrome.exe",["--headless","--no-first-run","--user-data-dir="+mkdtempSync(tmpdir()+"/pdfcheck-"),"--remote-debugging-port=0","about:blank"],{windowsHide:true});
const timeout=setTimeout(()=>{chrome.kill();process.exit(1)},45000);
try{
let port;
for await(const buf of chrome.stderr){port=String(buf).match(/127.0.0.1:(\d+)/)?.[1];if(port)break;console.log(String(buf).slice(0,200))}
const [tab]=await (await fetch("http://127.0.0.1:"+port+"/json/list")).json();
const ws=new WebSocket(tab.webSocketDebuggerUrl);
await new Promise(ok=>ws.onopen=ok);
let i=0;
const pending={};
ws.onmessage=e=>{let m=JSON.parse(e.data);if(m.method==="Log.entryAdded")console.log(m.params.entry.text.slice(0,200));if(m.id)pending[m.id](m.result);if(m.method==="Runtime.exceptionThrown")console.log(m.params.exceptionDetails.exception.description.slice(0,300))};
function call(method,params={}){return new Promise(ok=>{pending[++i]=ok;ws.send(JSON.stringify({id:i,method,params}))})}
const run=async expression=>(await call("Runtime.evaluate",{expression,returnByValue:true})).result.value;
await call("Log.enable");await call("Runtime.enable");
for(const [path,count] of [["notes/9",4],["work/cavs",2],["work/resume",1],["pdf/bikeability",1],["pdf/health-insurers",1]]){
await call("Emulation.setDeviceMetricsOverride",{width:375,height:810,deviceScaleFactor:2,mobile:true});
await call("Page.navigate",{url:"http://127.0.0.1:4198/"+path});
await sleep(500);
const visible='[...document.querySelectorAll(".pdf-viewer canvas")].filter(c=>c.style.visibility!=="hidden" && c.width>0)';
for(let j=0;j<26 && await run(visible+".length")!==count;j++)await sleep(150);
const state='[...document.querySelectorAll(".pdf-viewer")].map(v=>[v.innerText.slice(0,24),v.clientWidth,v.querySelector("canvas")?.clientWidth,v.querySelector("canvas")?.closest("[data-page-number]")?.dataset.pageNumber])';
console.log(path,await run(state));
if(await run('!!document.querySelector(".pdf-controls")')){
await run('document.querySelector(".pdf-controls button:last-child").click()');
await sleep(950);console.log("next",await run(state));
await run('document.querySelector(".pdf-controls button").click()');
await call("Emulation.clearDeviceMetricsOverride");await sleep(700);console.log("back",await run(state));
}
}
await call("Browser.close");
}finally{chrome.kill();server.httpServer.close();clearTimeout(timeout)}


