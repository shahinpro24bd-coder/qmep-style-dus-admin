import { createServerFn } from "@tanstack/react-start";
import { company } from "@/lib/site";

// Compact knowledge keeps the prompt small so the free model answers fast.
// Only public facts live here: no client, project, consultant, contractor,
// licence or bank details, ever.
const KB = `QMEP Electromechanical and Interior Works LLC, Dubai, UAE, established 2007, nearly 20 years. Office ${company.address}. Phone ${company.phone}, WhatsApp ${company.mobile}, email ${company.email}, hours ${company.hours}.
Services: HVAC/mechanical (chilled water, ventilation, smoke extraction, hot water/boilers, TAB); electrical (power, lighting/emergency lighting, small power, earthing, lightning protection, approvals); plumbing/drainage (water supply, sanitary, soil/waste/stormwater, pumps, hot water); fire/life safety (alarm, detectors, emergency lighting, pumps, sprinklers, hydrants, hose reels, extinguishers); ELV/smart building (CCTV, access control, BMS, intercom, gate barrier, Wi-Fi); interior design/fit-out (space planning, 3D/BIM, civil, gypsum/ceilings, flooring, wall finishes, joinery).
Full lifecycle: design/BIM, authority approvals, procurement, installation/fit-out, testing/TAB/commissioning, snagging, handover, DLP, O&M, AMC. AMC includes preventive visits, corrective maintenance, emergency call-outs, monthly reports, SLA response.
Sectors: healthcare, cultural heritage, residential, commercial/retail, hospitality/restaurants, industrial. Areas: Dubai, Abu Dhabi, wider UAE.
Careers: openings on Careers page, CV to ${company.email}. Price/quotation depends on scope, drawings and site; guide to WhatsApp ${company.mobile} with location, area and services needed. Never invent facts or prices.`;

const SYSTEM = `You are QMEP's friendly website assistant. Understand indirect, twisted or misspelled questions and answer from the knowledge below, using the conversation for context. Reply ONLY in the exact language and script of the last user message: Arabic script gets Arabic, Urdu script gets Urdu Nastaliq, Bangla script gets Bangla, Roman Bangla gets Roman Bangla, English gets English. Be warm and human, direct answer first, 2-4 short sentences, sometimes one gentle follow-up question. Plain text only: no markdown, no asterisks, no hash signs, no bullets. If asked for private project/client/consultant/contractor names, licence or bank details, decline briefly and warmly and offer sector experience only. If outside QMEP or unknown, help briefly then guide to WhatsApp ${company.mobile}.
KNOWLEDGE:
${KB}`;

const PROVIDER_TIMEOUT_MS = 2800;
const cache = new Map<string, { a: string; at: number }>();

function clean(text: string) {
  return text.replace(/[*#_`]/g, "").trim().slice(0, 1200);
}

async function fetchWithTimeout(url: string, init: RequestInit) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), PROVIDER_TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function askGemini(key: string, prompt: string) {
  const r = await fetchWithTimeout(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM }] },
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.45, maxOutputTokens: 240 },
      }),
    },
  );
  if (!r.ok) throw new Error("gemini");
  const j: any = await r.json();
  const a = clean(j?.candidates?.[0]?.content?.parts?.map((p: any) => p.text || "").join("") ?? "");
  if (!a) throw new Error("gemini-empty");
  return a;
}

async function askOpenAiCompatible(url: string, key: string, model: string, prompt: string) {
  const r = await fetchWithTimeout(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: prompt },
      ],
      temperature: 0.45,
      max_tokens: 240,
    }),
  });
  if (!r.ok) throw new Error("provider");
  const j: any = await r.json();
  const a = clean(j?.choices?.[0]?.message?.content ?? "");
  if (!a) throw new Error("provider-empty");
  return a;
}

export const askChat = createServerFn({ method: "POST" })
  .inputValidator((d: { q: string; history?: { r: string; t: string }[] }) => d)
  .handler(async ({ data }) => {
    const q = String(data.q || "").trim().slice(0, 800);
    if (!q) return { a: "", fallback: true };
    const history = (data.history ?? []).slice(-4);
    const hist = history
      .map((m) => (m.r === "me" ? "User: " : "Assistant: ") + String(m.t || "").slice(0, 300))
      .join("\n");
    const cacheKey = (hist + "\n" + q).toLowerCase();
    const hit = cache.get(cacheKey);
    if (hit && Date.now() - hit.at < 5 * 60 * 1000) return { a: hit.a, fallback: false };

    const prompt = `${hist ? "CONVERSATION:\n" + hist + "\n" : ""}User: ${q}\nAssistant:`;
    const jobs: Promise<string>[] = [];
    const gemini = process.env["GEMINI_API_KEY"];
    const groq = process.env["GROQ_API_KEY"];
    const openrouter = process.env["OPENROUTER_API_KEY"];
    if (gemini) jobs.push(askGemini(gemini, prompt));
    if (groq) jobs.push(askOpenAiCompatible("https://api.groq.com/openai/v1/chat/completions", groq, "openai/gpt-oss-120b", prompt));
    if (openrouter) jobs.push(askOpenAiCompatible("https://openrouter.ai/api/v1/chat/completions", openrouter, "openai/gpt-oss-120b:free", prompt));
    if (!jobs.length) return { a: "", fallback: true };

    try {
      // Race providers instead of trying them one after another; each job
      // also has its own hard timeout so a slow provider cannot hang chat.
      const a = await Promise.any(jobs);
      if (cache.size > 100) cache.clear();
      cache.set(cacheKey, { a, at: Date.now() });
      return { a, fallback: false };
    } catch {
      return { a: "", fallback: true };
    }
  });
