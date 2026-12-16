import { useState, useRef, useEffect } from "react";
import { askChat } from "@/lib/chat.functions";
import { company, faqs } from "@/lib/site";
export default function ChatBot(){
 const [open,setOpen]=useState(false);
 const [msgs,setMsgs]=useState<{r:string;t:string}[]>([{r:"bot",t:"Hello! Ask me anything about QMEP services, projects or contact."}]);
 const [q,setQ]=useState(""); const bodyRef=useRef<HTMLDivElement>(null); const [busy,setBusy]=useState(false); useEffect(()=>{bodyRef.current?.scrollTo({top:99999,behavior:"smooth"})},[msgs,busy]);
 async function send(){
  const text=q.trim(); if(!text||busy) return;
  setMsgs(m=>[...m,{r:"me",t:text}]); setQ(""); setBusy(true);
  let ans="";
  try{ const r:any=await askChat({data:{q:text,history:msgs}}); ans=(r?.a||"").replace(/[*#_`]/g,""); }catch{}
  if(!ans){
   const low=text.toLowerCase();
   const hit=(faqs as any[]).find(f=>low.split(/\s+/).some((w:string)=>w.length>3&&(f.q+" "+f.a).toLowerCase().includes(w)));
   ans=(hit?hit.a:`For this, please contact us on WhatsApp ${company.mobile} or call ${company.phone}.`).replace(/[*#_`]/g,"");
  }
  setMsgs(m=>[...m,{r:"bot",t:ans}]); setBusy(false);
 }
 return <>
  <button className="qm-chat-toggle" aria-label="Open chat" onClick={()=>setOpen(!open)}>{open?"×":"💬"}</button>
  {open&&<div className="qm-chat-box">
   <div className="qm-chat-head">QMEP Assistant<span>Online <button aria-label="Close chat" onClick={()=>setOpen(false)} style={{background:"none",border:"none",color:"#fff",fontSize:18,cursor:"pointer"}}>×</button></span></div>
   <div className="qm-chat-body" ref={bodyRef}>{msgs.map((m,i)=><div key={i} dir="auto" className={"qm-msg "+m.r}>{m.t}</div>)}{busy&&<div className="qm-msg bot">Typing…</div>}</div>
   <div className="qm-chat-foot"><input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask anything…"/><button onClick={send}>➤</button></div>
  </div>}
 </>;
}
