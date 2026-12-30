import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");
describe("round 7 bug hunt", () => {
  it("sitemap lists journey + every project detail page", () => {
    const sm = read("public/sitemap.xml");
    for (const u of ["/journey","/projects/oncology-center-dubai-hospital","/projects/dubai-heritage-village-al-shindagha","/projects/15-villas-al-lehbab-dubai","/projects/g9-residential-building-al-warqa","/projects/sushiwama-restaurant-yas-mall","/projects/yaba-arzaz-restaurant-awqaff-mall"])
      expect(sm).toContain(`https://www.qmep.ae${u}`);
  });
  it("robots keeps admin/auth/api-auth out of index", () => {
    const rb = read("public/robots.txt");
    expect(rb).toContain("Disallow: /admin"); expect(rb).toContain("Disallow: /auth"); expect(rb).toContain("Disallow: /api/auth");
  });
  it("404 has one h1 and schema has sameAs/logo/openingHours", () => {
    const root = read("src/routes/__root.tsx");
    expect(root).not.toContain('<h1 className="mb-4">Page Not Found</h1>');
    expect(root).toContain('"sameAs"'); expect(root).toContain('"openingHours":"Mo-Sa 08:00-18:00"');
  });
  it("kickers are not h4, main landmark + skip link exist, journey linked", () => {
    const layout = read("src/components/site/Layout.tsx");
    expect(layout).not.toContain('<h4 className="section-title');
    expect(layout).toContain('<main id="main-content">'); expect(layout).toContain('href="#main-content"');
    expect(layout).toContain('to: "/journey"');
  });
  it("forms and chat have accessible labels", () => {
    expect(read("src/components/site/Sections.tsx")).toContain('aria-label="Full Name"');
    expect(read("src/components/site/pages/CareersPage.tsx")).toContain('aria-label="Position applying for"');
    const chat = read("src/components/site/ChatBot.tsx");
    expect(chat).toContain('aria-label="Send message"'); expect(chat).toContain('"Escape"');
  });
});
