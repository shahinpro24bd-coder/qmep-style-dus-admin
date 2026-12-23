import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { SiteContent } from "@/lib/cms";

// Short server-side cache + hard timeout: this loader runs on every page,
// so a slow/hung Supabase response must never block the page (a 57s TTFB
// was measured on /amc). Built-in content is the fallback.
let cache: { at: number; data: SiteContent } | null = null;
const CACHE_MS = 60_000;
const TIMEOUT_MS = 2_500;

export const getSiteContent = createServerFn({ method: "GET" }).handler(async (): Promise<SiteContent> => {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.data;
  try {
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    const url = process.env["SUPABASE_URL"];
    if (!key || !url) return cache?.data ?? {};
    const sb = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
          h.set("apikey", key);
          const signal = init?.signal
            ? AbortSignal.any([init.signal, AbortSignal.timeout(TIMEOUT_MS)])
            : AbortSignal.timeout(TIMEOUT_MS);
          return fetch(input, { ...init, headers: h, signal });
        },
      },
    });
    const { data, error } = await sb.from("site_content").select("key, value");
    if (error) return cache?.data ?? {};
    const out: Record<string, unknown> = {};
    for (const r of data ?? []) out[r.key] = r.value;
    cache = { at: Date.now(), data: out as SiteContent };
    return cache.data;
  } catch {
    return cache?.data ?? {};
  }
});
