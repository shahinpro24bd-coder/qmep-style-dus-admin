import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (p: string) => readFileSync(new URL(p, import.meta.url), "utf8");
const layout = read("../components/site/Layout.tsx");
const admin = read("../routes/_authenticated/admin.tsx");
const editor = read("../routes/_authenticated/admin_.pages.$page.tsx");
const auth = read("../routes/auth.tsx");

describe("footer admin button + editing-only admin", () => {
  it("footer has a small Admin button to the existing login", () => {
    expect(layout).toContain('to="/auth"');
    expect(layout).toContain("ft-admin-btn");
    expect(layout).toContain("Admin sign in");
  });
  it("no default/public credential anywhere in admin code", () => {
    for (const src of [layout, admin, editor, auth]) expect(src).not.toContain("admin123");
    expect(auth).toContain("signInWithPassword");
  });
  it("admin UI is editing only: no counts, accounting or lead inbox", () => {
    for (const gone of ["Quote Requests", "Customers", "Invoices", "Reports", "AMC Contracts", "New quote requests", "quote_requests", "Business"])
      expect(admin).not.toContain(gone);
    for (const kept of ["Edit Pages", "Contact Info", "Services", "FAQs", "Account", "Sign out", "Save changes"])
      expect(admin).toContain(kept);
  });
  it("failed content load blocks editing instead of overwriting saved content", () => {
    expect(admin).toContain('setState("error")');
    expect(editor).toContain('setReady("error")');
    expect(admin).not.toContain("u.user!");
    expect(editor).not.toContain("u.user!");
  });
  it("image uploads are type and size validated", () => {
    expect(admin).toContain("imageError");
    expect(editor).toContain("10 * 1024 * 1024");
    expect(admin).not.toContain('accept="image/*"');
    expect(editor).not.toContain('accept="image/*"');
  });
  it("journey page is editable from admin", () => {
    expect(admin).toContain('"journey"');
    expect(editor).toContain("JourneyPage");
  });
});
