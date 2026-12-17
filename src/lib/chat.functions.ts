import { createServerFn } from "@tanstack/react-start";
import { company, services, faqs, processSteps, whyUs, lifecycle } from "@/lib/site";
const KB = `QMEP Electromechanical and Interior Works LLC, Dubai, UAE. Established 2007, nearly 20 years. Phone ${company.phone}, Mobile/WhatsApp ${company.mobile}, Email ${company.email}, Address ${(company as any).address ?? "Office 101-519, Hor Al Anz, Deira, Dubai, UAE"}.
Services: ${services.map((s:any)=>s.title+": "+(s.summary??"")+" "+((s.points??[]).join(", "))).join(" | ")}
Process: ${processSteps.map((s:any)=>s.title+": "+s.text).join(" | ")}
Why QMEP: ${whyUs.map((s:any)=>(s.title??"")+": "+(s.text??"")).join(" | ")}
Lifecycle: ${JSON.stringify(lifecycle).slice(0,1500)}
FAQs: ${faqs.map((f:any)=>f.q+" "+f.a).join(" | ")}

Extra knowledge from QMEP profile: Email info@qmep.ae. Detailed capabilities: MEP design/BIM, authority approvals, electrical power/lighting/earthing, HVAC chilled water, smoke management, plumbing/drainage, hot water/boilers, procurement, testing/TAB/commissioning, snagging, DLP, O&M, AMC yearly maintenance. Fire alarm, emergency lighting, firefighting pumps/sprinklers. ELV: CCTV, access control, BMS, intercom, gate barrier, Wi-Fi. Interior: concept/space planning, 3D/BIM, civil fit-out, gypsum/ceiling, flooring/stone, wall cladding, joinery, restaurant/hotel/office/retail fit-out.
Project experience (general only, no project-specific details): healthcare facilities, cultural heritage sites, residential villas and buildings, and restaurant/retail fit-outs including BIM design-build work, across Dubai, Abu Dhabi and the wider UAE. Never share project names, client/consultant/main-contractor names, licence numbers or confidential/bank info; if asked, decline politely and describe experience only by sector.
Careers: check website Careers page / email CV to info@qmep.ae.
Sectors: healthcare, cultural heritage, residential, commercial/retail, hospitality/restaurants, industrial across UAE (Dubai, Abu Dhabi and wider UAE).
AMC: Annual Maintenance Contracts for offices, retail, residential buildings and warehouses needing year-round reliability: emergency call-outs, routine PPM visits, 24/7 emergency response, dedicated account manager, monthly performance reports, SLA-based response times. Also DLP and O&M packages.
Careers: Dubai, UAE full-time openings listed on the careers page: MEP Project / Site Engineer, MEP Design & BIM Engineer, Quantity Surveyor / Estimation Engineer, HSE Officer / QA-QC Engineer. Apply via the careers page form or email CV to info@qmep.ae.
About: QMEP at a glance: established 2007, nearly 20 years, 6 service disciplines, work across the UAE. Mission and vision centre on speed and quality as core strengths, end-to-end project lifecycle from design to handover and maintenance.`;
export const askChat = createServerFn({ method: "POST" })
 .inputValidator((d:{q:string,history?:{r:string,t:string}[]})=>d)
 .handler(async ({data})=>{
  const gkey=process.env["GROQ_API_KEY"]; const okey=process.env["OPENROUTER_API_KEY"]; const key=process.env["GEMINI_API_KEY"];
  if(!key) return {a:"",fallback:true};
  const hist=(data.history??[]).slice(-4).map(m=>(m.r==="me"?"User: ":"Assistant: ")+m.t).join("\n");
  const prompt=`You are QMEP's smart website assistant, like Gemini: understand the user's real intent even if the question is indirect, twisted, misspelled, in ANY language or script in the world, especially Arabic (UAE), English (America), Urdu (Pakistan), Bangla, Roman Bangla, Hindi, or mixed. Think step by step silently, connect related info from the website knowledge below, and answer naturally in the user's own language AND script: Roman Bangla gets a Roman Bangla reply, Bangla script gets Bangla script, English gets English. Give direct useful answer first, then helpful detail. If asked for private details (project names, client, consultant or main-contractor names, licence numbers, confidential info), decline briefly and warmly in the user's language/script like a human would, say those details are kept private, offer only general sector experience, and do not dump a services list instead. If question is about price/quotation/timeline, explain it depends on project scope and guide them to WhatsApp ${company.mobile} with what info to send. If truly unknown or outside QMEP, still try to help generally, then guide to contact. Never invent QMEP facts not in knowledge. Talk like a real human team member on chat: natural, friendly, conversational, contractions, occasional light emoji (max 1), vary sentence length, sometimes ask a small follow-up question. Never sound like a brochure or robot. Keep most answers 2-5 short sentences unless detail is needed. PLAIN TEXT ONLY: never use markdown, no **, no #, no *, no bullet symbols, no headings. Use clean short paragraphs and simple line breaks only.
WEBSITE KNOWLEDGE:
${KB}
CONVERSATION:
${hist}
User: ${data.q}
HARD RULE: Reply ONLY in the exact language and script of the last user message. Arabic script question = full Arabic script answer, never English/Roman. Urdu script (آپ کی سروسز) = answer in Urdu Nastaliq script only, NEVER Roman Urdu. English = English. Roman = Roman. Check your reply script before sending.
Assistant:`;
  try{
   if(okey){const orr=await fetch("https://openrouter.ai/api/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${okey}`},body:JSON.stringify({model:"openai/gpt-oss-120b:free",messages:[{role:"user",content:prompt}],temperature:0.5,max_tokens:450})});const oj:any=await orr.json();const oa=oj?.choices?.[0]?.message?.content??"";if(oa)return{a:oa,fallback:false};} if(gkey){const gr=await fetch("https://api.groq.com/openai/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${gkey}`},body:JSON.stringify({model:"openai/gpt-oss-120b",messages:[{role:"user",content:prompt}],temperature:0.5,max_tokens:450})});const gj:any=await gr.json();const ga=gj?.choices?.[0]?.message?.content??"";if(ga)return{a:ga,fallback:false};}
   const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${key}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.5,maxOutputTokens:450}})});
   const j:any=await r.json();
   return {a:j?.candidates?.[0]?.content?.parts?.map((p:any)=>p.text).join("")??"",fallback:false};
  }catch{return {a:"",fallback:true};}
 });
