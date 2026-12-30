import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

// Round 9 security fix: the legacy username/password admin login (with a
// default-password auto-seed) was still callable as a public server
// function even though the UI signs in via Supabase. It is removed; every
// admin operation below requires a Supabase session with the admin role.
async function assertAdmin(supabase: {
  rpc: (fn: "has_role", args: { _user_id: string; _role: "admin" }) => PromiseLike<{ data: boolean | null; error: unknown }>;
}, userId: string) {
  const { data, error } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (error || !data) throw new Error("Administrator access required");
}

async function admin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin as any;
}

const TABLES = ["site_content", "quote_requests", "customers", "amc_contracts", "jobs", "invoices"] as const;
const dbInput = z.object({
  table: z.enum(TABLES),
  op: z.enum(["select", "insert", "update", "delete", "upsert"]),
  values: z.any().optional(),
  id: z.string().optional(),
  order: z.string().regex(/^[a-z_]+$/).optional(),
});

/** Admin-only table access for the dashboard. */
export const adminDb = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => dbInput.parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const db = (await admin()).from(data.table);
    let res;
    if (data.op === "select") {
      let q = db.select("*").limit(5000);
      if (data.order) q = q.order(data.order, { ascending: false });
      res = await q;
    } else if (data.op === "insert") res = await db.insert(data.values);
    else if (data.op === "upsert") res = await db.upsert(data.values);
    else if (data.op === "update") res = await db.update(data.values).eq("id", data.id!);
    else res = await db.delete().eq(data.table === "site_content" ? "key" : "id", data.id!);
    if (res.error) return { data: null, error: res.error.message as string };
    return { data: JSON.parse(JSON.stringify(res.data ?? null)), error: null };
  });

export const adminUpload = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => {
    if (!(d instanceof FormData)) throw new Error("Invalid upload");
    const file = d.get("file"), name = d.get("name");
    if (!(file instanceof File) || typeof name !== "string" || !/^uploads\/[A-Za-z0-9.-]+$/.test(name)) throw new Error("Invalid upload");
    if (!file.type.startsWith("image/") || file.type === "image/svg+xml" || file.size > 10 * 1024 * 1024) throw new Error("Images up to 10MB only (no SVG)");
    return { file, name };
  })
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const db = await admin();
    const { error } = await db.storage.from("site-media").upload(data.name, await data.file.arrayBuffer(), { contentType: data.file.type, cacheControl: "31536000" });
    if (error) throw new Error(error.message);
    return { path: data.name };
  });

/** Public quote attachment (drawings / BOQ). Stored in the private
 * site-media bucket under quote-uploads/ with a random name; the public
 * media route only serves uploads/ images, so attachments are never public.
 * Admin downloads via a short-lived signed URL (quoteAttachmentUrl). */
const QUOTE_FILE_EXTS = ["pdf", "xls", "xlsx", "csv", "dwg"] as const;
export const uploadQuoteAttachment = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => {
    if (!(d instanceof FormData)) throw new Error("Invalid upload");
    const file = d.get("file");
    if (!(file instanceof File) || file.size === 0) throw new Error("No file selected");
    if (file.size > 10 * 1024 * 1024) throw new Error("File must be 10MB or smaller");
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!(QUOTE_FILE_EXTS as readonly string[]).includes(ext)) throw new Error("Only PDF, Excel, CSV or DWG files are accepted");
    return { file, ext };
  })
  .handler(async ({ data }) => {
    const bytes = new Uint8Array(await data.file.arrayBuffer());
    const head = String.fromCharCode(...bytes.slice(0, 4));
    if (data.ext === "pdf" && head !== "%PDF") throw new Error("That file is not a valid PDF");
    if (data.ext === "xlsx" && !head.startsWith("PK")) throw new Error("That file is not a valid Excel file");
    if (data.ext === "xls" && !(bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 && bytes[3] === 0xe0)) throw new Error("That file is not a valid Excel file");
    if (data.ext === "dwg" && !head.startsWith("AC10")) throw new Error("That file is not a valid DWG drawing");
    if (data.ext === "csv" && bytes.slice(0, 4096).includes(0)) throw new Error("That file is not a valid CSV file");
    const safe = data.file.name.replace(/[^A-Za-z0-9._-]/g, "-").slice(-80);
    const path = `quote-uploads/${crypto.randomUUID()}-${safe}`;
    const db = await admin();
    const { error } = await db.storage.from("site-media").upload(path, bytes, { contentType: ({ pdf: "application/pdf", xls: "application/vnd.ms-excel", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", csv: "text/csv", dwg: "application/acad" } as Record<string, string>)[data.ext] ?? "application/octet-stream" });
    if (error) throw new Error("Upload failed. Please send the file on WhatsApp instead.");
    return { path };
  });

export const quoteAttachmentUrl = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ path: z.string().regex(/^quote-uploads\/[A-Za-z0-9._-]+$/) }).parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const db = await admin();
    const { data: signed, error } = await db.storage.from("site-media").createSignedUrl(data.path, 300);
    if (error || !signed?.signedUrl) return { url: null };
    return { url: signed.signedUrl as string };
  });
