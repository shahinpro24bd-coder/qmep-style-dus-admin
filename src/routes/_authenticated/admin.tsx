import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { defaults, savedFaqs, savedServices, type CmsCompany, type CmsFaq, type CmsService } from "@/lib/cms";
import { services as siteServices } from "@/lib/site";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Admin Panel | QMEP Electromechanical LLC" },
      { name: "description", content: "Edit QMEP website content." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Admin Panel | QMEP" },
      { property: "og:description", content: "QMEP website admin panel." },
    ],
  }),
  component: AdminPage,
});

// Editing only: no counts, no accounting, no lead inbox in the admin UI.
// Lead/quote data stays in the database untouched; it is simply not shown here.
type Tab = "dashboard" | "company" | "profile" | "services" | "faqs" | "account";

const sitePages = [
  { key: "home", name: "Home", path: "/", icon: "fa-home", desc: "Hero slides, about, services, process, FAQ" },
  { key: "about", name: "About", path: "/about", icon: "fa-info-circle", desc: "Company story and values" },
  { key: "services", name: "Services", path: "/services", icon: "fa-tools", desc: "All services overview" },
  { key: "amc", name: "AMC", path: "/amc", icon: "fa-file-contract", desc: "Annual maintenance contracts" },
  { key: "projects", name: "Projects", path: "/projects", icon: "fa-project-diagram", desc: "Project showcase" },
  { key: "careers", name: "Careers", path: "/careers", icon: "fa-briefcase", desc: "Open positions" },
  { key: "industries", name: "Industries", path: "/industries", icon: "fa-industry", desc: "Industries we serve" },
  { key: "journey", name: "Our Journey", path: "/journey", icon: "fa-route", desc: "QMEP since 2007" },
  { key: "contact", name: "Contact", path: "/contact", icon: "fa-envelope", desc: "Contact details and form" },
  ...siteServices.map((s) => ({ key: `service-${s.slug}`, name: s.title, path: `/services/${s.slug}`, icon: s.icon, desc: "Service detail page" })),
];
const companyFields: { key: keyof CmsCompany; label: string; type?: string }[] = [
  { key: "name", label: "Company name" },
  { key: "phone", label: "Phone (shown)", type: "tel" },
  { key: "phoneHref", label: "Phone link (tel:+971...)" },
  { key: "whatsappHref", label: "WhatsApp link (https://wa.me/...)", type: "url" },
  { key: "email", label: "Email", type: "email" },
  { key: "address", label: "Address" },
  { key: "hours", label: "Working hours" },
];

export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
export function imageError(file: { type: string; size: number }): string | null {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return "Only JPG, PNG or WebP images are allowed.";
  if (file.size > MAX_IMAGE_BYTES) return "Image is too large (max 10MB).";
  return null;
}

function AdminPage() {
  const nav = useNavigate();
  const router = useRouter();
  const [state, setState] = useState<"loading" | "ok" | "denied" | "error">("loading");
  const [tab, setTab] = useState<Tab>("dashboard");
  const [company, setCompany] = useState<CmsCompany>({ ...defaults.company });
  const [services, setServices] = useState<CmsService[]>(defaults.services.map((s) => ({ ...s, items: [...s.items] })));
  const [faqs, setFaqs] = useState<CmsFaq[]>(defaults.faqs.map((f) => ({ ...f })));
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<number | null>(null);

  const load = async () => {
    setState("loading");
    const { data: u, error: uErr } = await supabase.auth.getUser();
    if (uErr || !u.user) { nav({ to: "/auth", replace: true }); return; }
    const { data: ok, error: rErr } = await supabase.rpc("has_role", { _user_id: u.user.id, _role: "admin" });
    if (rErr) { setState("error"); return; }
    if (!ok) { setState("denied"); return; }
    const { data, error } = await supabase.from("site_content").select("key, value");
    // Never open the editor on defaults after a failed load: saving would
    // overwrite the client's saved content with the bundled defaults.
    if (error) { setState("error"); return; }
    for (const r of data ?? []) {
      if (r.key === "company") setCompany({ ...defaults.company, ...(r.value as object) });
      if (r.key === "services") {
        const saved = savedServices(r.value);
        if (saved) setServices(defaults.services.map((d) => ({ ...d, ...(saved.find((s) => s.slug === d.slug) ?? {}) })));
      }
      if (r.key === "faqs") { const f = savedFaqs(r.value); if (f) setFaqs(f); }
    }
    setDirty(false);
    setState("ok");
  };
  useEffect(() => { load(); }, []);

  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const touch = () => setDirty(true);
  const leaveGuard = () => !dirty || confirm("You have unsaved changes. Leave without saving?");

  const validate = (): string | null => {
    for (const f of companyFields) if (!String(company[f.key] ?? "").trim()) return `${f.label} cannot be empty.`;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(company.email.trim())) return "Email format is not valid.";
    if (!/^tel:\+?[0-9\s-]+$/.test(company.phoneHref.trim())) return "Phone link must look like tel:+97142297339.";
    if (!/^https:\/\/wa\.me\/[0-9]+/.test(company.whatsappHref.trim())) return "WhatsApp link must look like https://wa.me/971585933214.";
    for (const s of services) {
      if (!s.title.trim() || !s.summary.trim() || !s.cta.trim()) return `Service "${s.slug}": title, summary and button text cannot be empty.`;
      if (!s.items.some((i) => i.trim())) return `Service "${s.title}": add at least one included item.`;
    }
    for (const f of faqs) if (f.q.trim() && !f.a.trim()) return "Every FAQ question needs an answer.";
    return null;
  };

  const save = async () => {
    if (saving || state !== "ok") return;
    const problem = validate();
    if (problem) { toast.error(problem); return; }
    setSaving(true);
    const now = new Date().toISOString();
    const { error } = await supabase.from("site_content").upsert([
      { key: "company", value: company, updated_at: now },
      { key: "services", value: services.map((s) => ({ ...s, items: s.items.filter((x) => x.trim()) })), updated_at: now },
      { key: "faqs", value: faqs.filter((f) => f.q.trim()), updated_at: now },
    ] as never);
    setSaving(false);
    if (error) { toast.error("Could not save: " + error.message); return; }
    setDirty(false);
    toast.success("Saved! The website updates within about a minute.");
    router.invalidate();
  };

  const upload = async (idx: number, file: File) => {
    const problem = imageError(file);
    if (problem) { toast.error(problem); return; }
    setUploading(idx);
    const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
    const name = `${services[idx]!.slug}-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("site-images").upload(name, file, { contentType: file.type, cacheControl: "31536000" });
    setUploading(null);
    if (error) { toast.error("Upload failed: " + error.message); return; }
    setServices((s) => s.map((x, i) => (i === idx ? { ...x, image: `/api/public/img/${name}` } : x)));
    touch();
    toast.success("Image uploaded — click Save to publish.");
  };

  const signOut = async () => {
    if (!leaveGuard()) return;
    const { error } = await supabase.auth.signOut();
    if (error) { toast.error("Sign out failed: " + error.message); return; }
    nav({ to: "/auth", replace: true });
  };

  if (state === "loading") return <div className="p-5 text-center">Loading…</div>;
  if (state === "error") return (
    <div className="p-5 text-center">
      <h3>Could not load saved content</h3>
      <p className="text-muted">Editing is paused so saved content is not overwritten. Check your connection and retry.</p>
      <button className="btn btn-primary mt-2" onClick={load}>Retry</button>
    </div>
  );
  if (state === "denied") return (
    <div className="p-5 text-center"><h3>No admin access</h3><button className="btn btn-primary mt-3" onClick={signOut}>Sign out</button></div>
  );

  const tabs: [Tab, string, string][] = [
    ["dashboard", "Edit Pages", "fa-pen"],
    ["company", "Contact Info", "fa-building"],
    ["profile", "Company Profile", "fa-file-pdf"],
    ["services", "Services", "fa-tools"],
    ["faqs", "FAQs", "fa-question-circle"],
    ["account", "Account", "fa-user-cog"],
  ];

  return (
    <div className="bg-light" style={{ minHeight: "100vh" }}>
      <header className="bg-dark text-white sticky-top" style={{ zIndex: 50 }}>
        <div className="container d-flex flex-wrap align-items-center gap-2 py-3">
          <h4 className="text-white m-0 me-auto">QMEP <span className="text-primary">Admin</span></h4>
          <a href="/" target="_blank" rel="noreferrer" className="btn btn-outline-light btn-sm"><i className="fa fa-external-link-alt me-1" aria-hidden="true"></i>View site</a>
          <button className="btn btn-primary btn-sm px-3" onClick={save} disabled={saving || !dirty}>
            {saving ? "Saving…" : dirty ? "Save changes •" : "Saved"}
          </button>
          <button className="btn btn-outline-light btn-sm" onClick={signOut}>Sign out</button>
        </div>
      </header>
      <div className="container py-4">
        <div className="d-flex flex-wrap gap-2 mb-4" role="tablist" aria-label="Admin sections">
          {tabs.map(([k, label, icon]) => (
            <button key={k} role="tab" aria-selected={tab === k} className={`btn ${tab === k ? "btn-primary" : "btn-light border"}`} onClick={() => setTab(k)}>
              <i className={`fa ${icon} me-2`} aria-hidden="true"></i>{label}
            </button>
          ))}
        </div>

        {tab === "dashboard" && (
          <>
            <h4 className="mb-1">Which page do you want to edit?</h4>
            <p className="text-muted mb-3">Open a page to change its texts and photos directly on the page.</p>
            <div className="row g-3 mb-4">
              {sitePages.map((p) => (
                <div className="col-sm-6 col-lg-4 col-xl-3" key={p.key}>
                  <Link to="/admin/pages/$page" params={{ page: p.key }} className="adm-page is-ready text-reset text-decoration-none"
                    onClick={(e) => { if (!leaveGuard()) e.preventDefault(); }}>
                    <span className="adm-page-icon"><i className={`fa ${p.icon}`} aria-hidden="true"></i></span>
                    <h5 className="m-0">{p.name}</h5>
                    <small className="text-muted">{p.desc}</small>
                    <span className="text-primary mt-auto fw-bold"><i className="fa fa-pen me-1" aria-hidden="true"></i>Edit page</span>
                  </Link>
                </div>
              ))}
            </div>
            <div className="bg-white p-4 shadow-sm">
              <h5 className="mb-3">Quick edit</h5>
              <div className="d-flex flex-wrap gap-2">
                <button className="btn btn-light border" onClick={() => setTab("company")}><i className="fa fa-phone me-2" aria-hidden="true"></i>Update contact info</button>
                <button className="btn btn-light border" onClick={() => setTab("profile")}><i className="fa fa-file-pdf me-2" aria-hidden="true"></i>Update company profile</button>
                <button className="btn btn-light border" onClick={() => setTab("services")}><i className="fa fa-tools me-2" aria-hidden="true"></i>Manage services</button>
                <button className="btn btn-light border" onClick={() => setTab("faqs")}><i className="fa fa-question-circle me-2" aria-hidden="true"></i>Edit FAQs</button>
                <button className="btn btn-light border" onClick={() => setTab("account")}><i className="fa fa-key me-2" aria-hidden="true"></i>Change password</button>
              </div>
            </div>
          </>
        )}

        {tab === "account" && <Account />}

        {tab === "profile" && <CompanyProfile />}

        {tab === "company" && (
          <div className="bg-white p-4 shadow-sm">
            <h4 className="mb-4">Contact information (shown across the website)</h4>
            <div className="row g-3">
              {companyFields.map((f) => (
                <div className="col-md-6" key={f.key}>
                  <label className="form-label" htmlFor={`adm-company-${f.key}`}>{f.label}</label>
                  <input id={`adm-company-${f.key}`} type={f.type ?? "text"} className="form-control" value={company[f.key]}
                    onChange={(e) => { setCompany({ ...company, [f.key]: e.target.value }); touch(); }} />
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "services" && services.map((s, i) => (
          <div className="bg-white p-4 shadow-sm mb-4" key={s.slug}>
            <div className="row g-4">
              <div className="col-md-3">
                <img src={s.image} alt={s.title} className="w-100 mb-2" style={{ aspectRatio: "4/3", objectFit: "cover" }} />
                <label className={`btn btn-outline-primary btn-sm w-100 ${uploading === i ? "disabled" : ""}`}>
                  <i className="fa fa-upload me-1" aria-hidden="true"></i>{uploading === i ? "Uploading…" : "Change image"}
                  <input type="file" accept="image/jpeg,image/png,image/webp" hidden disabled={uploading !== null}
                    onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) upload(i, f); }} />
                </label>
                <small className="text-muted d-block mt-1">JPG, PNG or WebP, max 10MB.</small>
              </div>
              <div className="col-md-9">
                <label className="form-label" htmlFor={`adm-svc-title-${s.slug}`}>Title</label>
                <input id={`adm-svc-title-${s.slug}`} className="form-control mb-3" value={s.title} onChange={(e) => { setServices(services.map((x, j) => j === i ? { ...x, title: e.target.value } : x)); touch(); }} />
                <label className="form-label" htmlFor={`adm-svc-summary-${s.slug}`}>Summary</label>
                <textarea id={`adm-svc-summary-${s.slug}`} className="form-control mb-3" rows={2} value={s.summary} onChange={(e) => { setServices(services.map((x, j) => j === i ? { ...x, summary: e.target.value } : x)); touch(); }} />
                <label className="form-label" htmlFor={`adm-svc-items-${s.slug}`}>What's included (one per line)</label>
                <textarea id={`adm-svc-items-${s.slug}`} className="form-control mb-3" rows={5} value={s.items.join("\n")} onChange={(e) => { setServices(services.map((x, j) => j === i ? { ...x, items: e.target.value.split("\n") } : x)); touch(); }} />
                <label className="form-label" htmlFor={`adm-svc-cta-${s.slug}`}>Button text</label>
                <input id={`adm-svc-cta-${s.slug}`} className="form-control" value={s.cta} onChange={(e) => { setServices(services.map((x, j) => j === i ? { ...x, cta: e.target.value } : x)); touch(); }} />
              </div>
            </div>
          </div>
        ))}

        {tab === "faqs" && (
          <div className="bg-white p-4 shadow-sm">
            {faqs.map((f, i) => (
              <div className="border-bottom pb-3 mb-3" key={i}>
                <div className="d-flex gap-2 mb-2">
                  <input className="form-control fw-bold" placeholder="Question" aria-label={`FAQ question ${i + 1}`} value={f.q} onChange={(e) => { setFaqs(faqs.map((x, j) => j === i ? { ...x, q: e.target.value } : x)); touch(); }} />
                  <button className="btn btn-outline-danger" onClick={() => { setFaqs(faqs.filter((_, j) => j !== i)); touch(); }} aria-label={`Delete question ${i + 1}`}><i className="fa fa-trash" aria-hidden="true"></i></button>
                </div>
                <textarea className="form-control" rows={2} placeholder="Answer" aria-label={`FAQ answer ${i + 1}`} value={f.a} onChange={(e) => { setFaqs(faqs.map((x, j) => j === i ? { ...x, a: e.target.value } : x)); touch(); }} />
              </div>
            ))}
            <button className="btn btn-outline-primary" onClick={() => { setFaqs([...faqs, { q: "", a: "" }]); touch(); }}><i className="fa fa-plus me-1" aria-hidden="true"></i>Add question</button>
          </div>
        )}
      </div>
    </div>
  );
}

function Account() {
  const [cur, setCur] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (pw.length < 8) { toast.error("New password must be at least 8 characters."); return; }
    if (pw !== pw2) { toast.error("Passwords do not match."); return; }
    setBusy(true);
    const { data: u } = await supabase.auth.getUser();
    if (!u.user?.email) { setBusy(false); toast.error("Session expired. Sign in again."); return; }
    const check = await supabase.auth.signInWithPassword({ email: u.user.email, password: cur });
    if (check.error) { setBusy(false); toast.error("Current password is wrong."); return; }
    const { error } = await supabase.auth.updateUser({ password: pw, current_password: cur } as never);
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    setCur(""); setPw(""); setPw2("");
    toast.success("Password changed.");
  };
  return (
    <form onSubmit={submit} className="bg-white p-4 shadow-sm" style={{ maxWidth: 480 }}>
      <h4 className="mb-4">Change admin password</h4>
      <label className="form-label" htmlFor="adm-pw-cur">Current password</label>
      <input id="adm-pw-cur" type="password" className="form-control mb-3" value={cur} onChange={(e) => setCur(e.target.value)} required autoComplete="current-password" />
      <label className="form-label" htmlFor="adm-pw-new">New password (min 8 characters)</label>
      <input id="adm-pw-new" type="password" className="form-control mb-3" value={pw} onChange={(e) => setPw(e.target.value)} required minLength={8} autoComplete="new-password" />
      <label className="form-label" htmlFor="adm-pw-rep">Repeat new password</label>
      <input id="adm-pw-rep" type="password" className="form-control mb-4" value={pw2} onChange={(e) => setPw2(e.target.value)} required minLength={8} autoComplete="new-password" />
      <button className="btn btn-primary px-4" disabled={busy}>{busy ? "Saving…" : "Change password"}</button>
    </form>
  );
}

export const MAX_PROFILE_BYTES = 20 * 1024 * 1024;
export function profileError(file: { name: string; size: number }): string | null {
  if (!file.name.toLowerCase().endsWith(".pdf")) return "Only PDF files are accepted.";
  if (file.size === 0) return "That file is empty.";
  if (file.size > MAX_PROFILE_BYTES) return "PDF is too large (max 20MB).";
  return null;
}

function CompanyProfile() {
  const [status, setStatus] = useState<{ uploaded: boolean; name: string | null; size: number | null; updatedAt: string | null } | null>(null);
  const [busy, setBusy] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const refresh = async () => {
    setLoadError(false);
    try {
      const { companyProfileStatus } = await import("@/lib/admin.functions");
      setStatus(await companyProfileStatus());
    } catch { setLoadError(true); }
  };
  useEffect(() => { refresh(); }, []);

  const upload = async (file: File) => {
    const problem = profileError(file);
    if (problem) { toast.error(problem); return; }
    setBusy(true);
    try {
      const { uploadCompanyProfile } = await import("@/lib/admin.functions");
      const fd = new FormData();
      fd.set("file", file);
      await uploadCompanyProfile({ data: fd });
      toast.success("Company Profile updated! The download button now gives this PDF.");
      await refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed.");
    } finally { setBusy(false); }
  };

  const revert = async () => {
    if (!confirm("Remove the uploaded PDF? The website will go back to the automatic Company Profile.")) return;
    setBusy(true);
    try {
      const { deleteCompanyProfile } = await import("@/lib/admin.functions");
      await deleteCompanyProfile();
      toast.success("Uploaded PDF removed. Automatic Company Profile is back.");
      await refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Delete failed.");
    } finally { setBusy(false); }
  };

  return (
    <div className="bg-white p-4 shadow-sm" style={{ maxWidth: 640 }}>
      <h4 className="mb-2">Company Profile PDF</h4>
      <p className="text-muted mb-4">This is the file visitors download from the header, menu and footer. Upload a new PDF to replace it — it goes live right away, no Save needed.</p>
      {loadError ? (
        <div>
          <p className="text-danger">Could not check the current file.</p>
          <button className="btn btn-outline-primary btn-sm" onClick={refresh}>Retry</button>
        </div>
      ) : status === null ? (
        <p className="text-muted">Checking current file…</p>
      ) : (
        <div className="border p-3 mb-4">
          <div className="fw-bold mb-1"><i className="fa fa-file-pdf me-2 text-danger" aria-hidden="true"></i>
            {status.uploaded ? status.name : "Automatic Company Profile (generated by the website)"}
          </div>
          <small className="text-muted d-block">
            {status.uploaded
              ? `Uploaded file${status.size ? ` · ${(status.size / 1024 / 1024).toFixed(2)} MB` : ""}${status.updatedAt ? ` · updated ${new Date(status.updatedAt).toLocaleString()}` : ""}`
              : "No PDF uploaded yet. Upload one below to replace it."}
          </small>
          <a href="/api/public/company-profile" download className="btn btn-outline-primary btn-sm mt-3">
            <i className="fa fa-download me-1" aria-hidden="true"></i>Download current file
          </a>
        </div>
      )}
      <label className={`btn btn-primary ${busy ? "disabled" : ""}`}>
        <i className="fa fa-upload me-1" aria-hidden="true"></i>{busy ? "Working…" : status?.uploaded ? "Replace PDF" : "Upload PDF"}
        <input type="file" accept="application/pdf,.pdf" hidden disabled={busy}
          onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) upload(f); }} />
      </label>
      <small className="text-muted d-block mt-2">PDF only, max 20MB.</small>
      {status?.uploaded && (
        <button className="btn btn-outline-danger mt-4" disabled={busy} onClick={revert}>
          <i className="fa fa-trash me-1" aria-hidden="true"></i>Remove uploaded PDF (back to automatic)
        </button>
      )}
    </div>
  );
}
