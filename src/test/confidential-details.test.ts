import { describe, expect, it } from "vitest";
import { company, faqs, services } from "@/lib/site";
import { selectedProjects as projects } from "@/lib/projects";

// Client rule: licence/registration numbers and client or main-contractor names stay off the public site.
describe("confidential details", () => {
  it("lists the current contact details", () => {
    expect(company.email).toBe("info@qmep.ae");
    expect(company.mobileHref).toBe("tel:+971585933214");
  });
  it("carries no licence or registration numbers", () => {
    const text = JSON.stringify({ company, faqs, services });
    for (const secret of ["597867", "1013054", "121391", "561759882"]) expect(text).not.toContain(secret);
  });
  it("names no client, consultant or main contractor on a project", () => {
    for (const p of projects) {
      expect(p).not.toHaveProperty("client");
      expect(p).not.toHaveProperty("consultant");
      expect(p).not.toHaveProperty("mainContractor");
    }
  });
});
