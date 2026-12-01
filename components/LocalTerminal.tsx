"use client";
import {useState,useRef,useEffect} from "react";
import {terminalOutput} from "@/lib/route";
export function LocalTerminal(){
 const [state,setState]=useState<"idle"|"copied"|"error">("idle");
 const timeout=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>()=>{if(timeout.current)clearTimeout(timeout.current);},[]);
 async function copy(){
  if(timeout.current)clearTimeout(timeout.current);
  try{await navigator.clipboard.writeText(terminalOutput);setState("copied");}
  catch{setState("error");}
  timeout.current=setTimeout(()=>setState("idle"),2400);
 }
 return <div className="terminal reference-terminal"><div className="terminal-bar"><span><i aria-hidden="true"/>LOCAL EVALUATION / UZUSKE 1.0.0</span><button className="terminal-copy" type="button" onClick={copy} aria-label="Copy example output" data-state={state}><span>{state==="copied"?"Copied ✓":state==="error"?"Copy unavailable":"Copy output ↗"}</span></button></div><pre className="terminal-body">{terminalOutput}</pre><p className="terminal-status" role="status">{state==="copied"?"Example output copied.":state==="error"?"Clipboard access unavailable. Select the output to copy it manually.":""}</p></div>;
}
