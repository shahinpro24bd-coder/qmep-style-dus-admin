import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");

describe("round 8 bug hunt", () => {
  it("no Georgia/serif anywhere in styles, gold-on-gold icon fixed", () => {
    const css = read("src/styles.css");
    expect(css).not.toContain("Georgia");
    expect(css).toContain(".abx-chip-ico .fa{color:var(--abx-ink) !important}");
  });
  it("company profile PDF redirect + security headers", () => {
    const v = read("vercel.json");
    expect(v).toContain("/QMEP-Company-Profile.pdf");
    expect(v).toContain("/api/public/company-profile");
    expect(v).toContain("X-Content-Type-Options");
    expect(v).toContain("X-Frame-Options");
    expect(v).toContain("Content-Security-Policy-Report-Only");
  });
  it("journey canonical + og:url, schema offer catalog, no PO-box postalCode", () => {
    expect(read("src/routes/journey.tsx")).toContain('rel: "canonical", href: "https://www.qmep.ae/journey"');
    const root = read("src/routes/__root.tsx");
    expect(root).toContain('"@type":"OfferCatalog"');
    expect(root).not.toContain('"postalCode"');
    expect(root).toContain("twitter:image");
  });
  it("CMS empty values cannot blank live content", () => {
    const cms = read("src/lib/cms.ts");
    expect(cms).toContain("savedCompany");
    expect(read("src/lib/editable.tsx")).toContain("pageTexts[k]?.trim()");
  });
  it("quote form honeypot, upload MIME forced, img route hardened", () => {
    expect(read("src/components/site/Sections.tsx")).toContain('name="website"');
    expect(read("src/lib/admin.functions.ts")).toContain('"application/pdf"');
    const img = read("src/routes/api/public/img.$.ts");
    expect(img).toContain("x-content-type-options");
    expect(img).toContain("image/svg+xml");
  });
});
