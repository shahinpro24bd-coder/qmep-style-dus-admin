import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");

// Round 9 bug hunt guards.
describe("bug hunt round 9", () => {
  it("bootstrap-icons CSS not loaded (only 404 used it, now FontAwesome)", () => {
    const root = read("src/routes/__root.tsx");
    expect(root).not.toContain("bootstrap-icons.css");
    expect(root).not.toContain("bi bi-");
    expect(root).toContain("fa fa-exclamation-triangle");
  });

  it("404/admin inherit noindex, public routes opt into index", () => {
    expect(read("src/routes/__root.tsx")).toContain(
      '{ name: "robots", content: "noindex, follow" }',
    );
    for (const f of ["index", "about", "services", "projects", "amc", "careers", "contact", "journey", "industries"]) {
      expect(read(`src/routes/${f}.tsx`)).toContain(
        '{ name: "robots", content: "index, follow" }',
      );
    }
  });

  it("home carries FAQPage schema from the same faqs data", () => {
    const home = read("src/routes/index.tsx");
    expect(home).toContain('"FAQPage"');
    expect(home).toContain("faqs.map");
  });

  it("maps iframe lazy, sitemap lastmod, og image dimensions", () => {
    expect(read("src/components/site/pages/ContactPage.tsx")).toContain('loading="lazy"');
    expect(read("public/sitemap.xml")).toContain("<lastmod>");
    expect(read("src/routes/__root.tsx")).toContain("og:image:width");
  });

  it("more menu exposes expanded state, focus outlines visible", () => {
    const layout = read("src/components/site/Layout.tsx");
    expect(layout).toContain("aria-expanded={moreOpen}");
    expect(layout).toContain('aria-controls="qn-more-panel"');
    const css = read("src/styles.css");
    expect(css).toContain(".wwo-node:focus-visible");
    expect(css).toContain(".qm-chat-foot input:focus-visible");
  });

  it("no LinkedIn wording left in careers form", () => {
    expect(read("src/components/site/pages/CareersPage.tsx")).not.toContain("LinkedIn");
  });
});

describe("bug hunt round 9 security", () => {
  it("legacy default-password admin login removed", () => {
    const fns = read("src/lib/admin.functions.ts");
    expect(fns).not.toContain("adminLogin");
    expect(fns).not.toContain("DEFAULT_ADMIN");
    expect(fns).not.toContain("admin_credentials");
    expect(read("src/lib/admin-auth.server.ts")).not.toContain("DEFAULT_ADMIN");
    // Admin operations require Supabase admin role instead.
    expect(fns).toContain("requireSupabaseAuth");
    expect(fns).toContain("has_role");
  });

  it("chat local answers use word boundaries (operate != rate)", () => {
    const chat = read("src/lib/chat-local.ts");
    expect(chat).toContain("\\b(rate|dam)\\b");
    expect(chat).not.toContain('"rate", "how much"');
  });

  it("careers honeypot + double-submit guards", () => {
    const careers = read("src/components/site/pages/CareersPage.tsx");
    expect(careers).toContain('name="website"');
    expect(careers).toContain("if (busy) return;");
    expect(read("src/components/site/Sections.tsx")).toContain("if (busy) return;");
  });
});
