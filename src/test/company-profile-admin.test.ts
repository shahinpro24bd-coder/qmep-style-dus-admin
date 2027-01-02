import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const read = (p: string) => readFileSync(p, "utf8");

describe("company profile admin update", () => {
  it("admin upload is admin-only, PDF-only, size-capped, magic-checked", () => {
    const fn = read("src/lib/admin.functions.ts");
    expect(fn).toContain("uploadCompanyProfile");
    expect(fn).toContain("deleteCompanyProfile");
    expect(fn).toContain("companyProfileStatus");
    expect(fn).toContain('"%PDF"');
    expect(fn).toContain("20 * 1024 * 1024");
    expect(fn).toContain("company-profile/QMEP-Company-Profile.pdf");
    // every profile fn asserts admin
    const section = fn.slice(fn.indexOf("companyProfileStatus"));
    expect(section.match(/assertAdmin/g)?.length).toBeGreaterThanOrEqual(3);
    expect(section.match(/requireSupabaseAuth/g)?.length).toBeGreaterThanOrEqual(3);
  });

  it("public route serves uploaded PDF first, generated fallback", () => {
    const route = read("src/routes/api/public/company-profile.ts");
    expect(route).toContain("company-profile/QMEP-Company-Profile.pdf");
    expect(route).toContain("companyProfilePdf()");
    expect(route.indexOf("download(")).toBeLessThan(route.indexOf("companyProfilePdf()"));
  });

  it("admin UI has Company Profile tab with upload/download/revert", () => {
    const admin = read("src/routes/_authenticated/admin.tsx");
    expect(admin).toContain('"Company Profile"');
    expect(admin).toContain("accept=\"application/pdf,.pdf\"");
    expect(admin).toContain("Download current file");
    expect(admin).toContain("Remove uploaded PDF");
    expect(admin).toContain("profileError");
  });

  it("all public download links use the same route", () => {
    const layout = read("src/components/site/Layout.tsx");
    expect(layout.match(/\/api\/public\/company-profile/g)?.length).toBeGreaterThanOrEqual(3);
  });
});
