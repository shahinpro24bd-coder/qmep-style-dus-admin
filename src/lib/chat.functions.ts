import { createServerFn } from "@tanstack/react-start";
import { company, services, faqs } from "@/lib/site";
const KB = `QMEP Electromechanical and Interior Works LLC, Dubai, UAE. Established 2007. Phone ${company.phone}, Mobile/WhatsApp ${company.mobile}, Email ${company.email}, Address ${(company as any).address ?? "Deira, Dubai, UAE"}.
Services: ${services.map((s:any)=>s.title+": "+(s.summary??"")).join(" | ")}
FAQs: ${faqs.map((f:any)=>f.q+" "+f.a).join(" | ")}`;
export const askChat = createServerFn({ method: "POST" })
 .inputValidator((d:{q:string})=>d)
 .handler(async ({data})=>{
  const key=process.env["GEMINI_API_KEY"];
  if(!key) return {a:"DEBUG no key",fallback:true};
  try{
   const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:`You are QMEP website assistant. Answer ONLY from this info, in the user's language, short and helpful. If unknown, say to contact WhatsApp ${company.mobile}.\nINFO:\n${KB}\nQUESTION: ${data.q}`}]}]})});
   const j:any=await r.json();
   return {a:j?.candidates?.[0]?.content?.parts?.[0]?.text??("DEBUG "+JSON.stringify(j).slice(0,300)),fallback:false};
  }catch(e:any){return {a:"DEBUG err "+String(e),fallback:true};}
 });
