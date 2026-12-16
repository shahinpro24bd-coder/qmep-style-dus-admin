import { createServerFn } from "@tanstack/react-start";
import { company, services, faqs, processSteps, whyUs, lifecycle } from "@/lib/site";
const KB = `QMEP Electromechanical and Interior Works LLC, Dubai, UAE. Established 2007, nearly 20 years. Phone ${company.phone}, Mobile/WhatsApp ${company.mobile}, Email ${company.email}, Address ${(company as any).address ?? "Office 101-519, Hor Al Anz, Deira, Dubai, UAE"}.
Services: ${services.map((s:any)=>s.title+": "+(s.summary??"")+" "+((s.points??[]).join(", "))).join(" | ")}
Process: ${processSteps.map((s:any)=>s.title+": "+s.text).join(" | ")}
Why QMEP: ${whyUs.map((s:any)=>(s.title??"")+": "+(s.text??"")).join(" | ")}
Lifecycle: ${JSON.stringify(lifecycle).slice(0,1500)}
FAQs: ${faqs.map((f:any)=>f.q+" "+f.a).join(" | ")}
Sectors: healthcare, cultural heritage, residential, commercial/retail, hospitality/restaurants, industrial across UAE (Dubai, Abu Dhabi and wider UAE).`;
export const askChat = createServerFn({ method: "POST" })
 .inputValidator((d:{q:string,history?:{r:string,t:string}[]})=>d)
 .handler(async ({data})=>{
  const key=process.env["GEMINI_API_KEY"];
  if(!key) return {a:"",fallback:true};
  const hist=(data.history??[]).slice(-8).map(m=>(m.r==="me"?"User: ":"Assistant: ")+m.t).join("\n");
  const prompt=`You are QMEP's smart website assistant, like Gemini: understand the user's real intent even if the question is indirect, twisted, misspelled, in Bangla, Roman Bangla, English, Arabic or mixed. Think step by step silently, connect related info from the website knowledge below, and answer naturally in the user's own language/script. Give direct useful answer first, then helpful detail. If question is about price/quotation/timeline, explain it depends on project scope and guide them to WhatsApp ${company.mobile} with what info to send. If truly unknown or outside QMEP, still try to help generally, then guide to contact. Never invent QMEP facts not in knowledge. Be warm, short but complete, no robotic repetition. PLAIN TEXT ONLY: never use markdown, no **, no #, no *, no bullet symbols, no headings. Use clean short paragraphs and simple line breaks only.
WEBSITE KNOWLEDGE:
${KB}
CONVERSATION:
${hist}
User: ${data.q}
Assistant:`;
  try{
   const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${key}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.7,maxOutputTokens:600}})});
   const j:any=await r.json();
   return {a:j?.candidates?.[0]?.content?.parts?.map((p:any)=>p.text).join("")??"",fallback:false};
  }catch{return {a:"",fallback:true};}
 });
