import { useState, useRef, useEffect } from "react";
import { askChat } from "@/lib/chat.functions";
import { fallbackChatAnswer, localChatAnswer } from "@/lib/chat-local";
export default function ChatBot({ open, onClose }: { open: boolean; onClose: () => void }){
 const [msgs,setMsgs]=useState<{r:string;t:string}[]>([{r:"bot",t:"Hello! Ask me anything about QMEP services, projects or contact."}]);
 const [q,setQ]=useState(""); const bodyRef=useRef<HTMLDivElement>(null); const [busy,setBusy]=useState(false); useEffect(()=>{bodyRef.current?.scrollTo({top:99999,behavior:"smooth"})},[msgs,busy]);
 useEffect(()=>{ if(!open) return; const onKey=(e:KeyboardEvent)=>{ if(e.key==="Escape") onClose(); }; window.addEventListener("keydown",onKey); return ()=>window.removeEventListener("keydown",onKey); },[open,onClose]);
 async function send(){
  const text=q.trim(); if(!text||busy) return;
  setMsgs(m=>[...m,{r:"me",t:text}]); setQ(""); setBusy(true);
  // Common questions answer instantly on the device; only nuanced
  // questions wait for the AI model.
  let ans=localChatAnswer(text) || "";
  if(!ans){
   try{
    const history=msgs.slice(-4).map(m=>({r:m.r,t:m.t.slice(0,300)}));
    const r:any=await Promise.race([
     askChat({data:{q:text,history}}),
     new Promise((_,reject)=>setTimeout(()=>reject(new Error("chat-timeout")),3200)),
    ]);
    ans=(r?.a||"").replace(/[*#_`]/g,"");
   }catch{}
  }
  if(!ans) ans=fallbackChatAnswer(text).replace(/[*#_`]/g,"");
  setMsgs(m=>[...m,{r:"bot",t:ans}]); setBusy(false);
 }
 return <>
  {open&&<div className="qm-chat-box" role="dialog" aria-label="QMEP Assistant chat">
   <div className="qm-chat-head">QMEP Assistant<span>Online <button aria-label="Close chat" onClick={onClose} style={{background:"none",border:"none",color:"#fff",fontSize:18,cursor:"pointer"}}>×</button></span></div>
   <div className="qm-chat-body" ref={bodyRef} aria-live="polite">{msgs.map((m,i)=><div key={i} dir="auto" className={"qm-msg "+m.r}>{m.t}</div>)}{busy&&<div className="qm-msg bot">Typing…</div>}</div>
   <div className="qm-chat-foot"><input value={q} maxLength={500} aria-label="Ask QMEP a question" onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask anything…"/><button type="button" aria-label="Send message" disabled={busy||!q.trim()} onClick={send}>➤</button></div>
  </div>}
 </>;
}
