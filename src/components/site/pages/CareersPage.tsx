import { useRef, useState, type FormEvent } from "react";
import about2Asset from "@/assets/about-2.webp.asset.json";
import { company } from "@/lib/site";
import { PageHeader, SectionTitle } from "@/components/site/Layout";
import { ContactLine } from "@/components/site/Sections";
import { Reveal, Words, dl } from "@/components/site/Reveal";
import { T } from "@/lib/editable";
import { Qi, type QiName } from "@/components/site/Icons";

const pillars: { icon: QiName; title: string; text: string }[] = [
  { icon: "learning", title: "Learn From Experienced Engineers", text: "Work beside engineers and supervisors with nearly 20 years of UAE project experience, and build real skills in HVAC, electrical, plumbing and firefighting works." },
  { icon: "safety", title: "Safety Comes First", text: "Every site runs under our HSE Policy, with proper training, supervision and resources, so everyone goes home safe." },
  { icon: "growth", title: "Room To Grow", text: "From site to design office, we develop our people and give them more responsibility as their skills grow." },
  { icon: "team", title: "One Team, One Standard", text: "We work together with accountability and respect, and we share one goal on every project: quality work, delivered on time." },
];

const hiringSteps = [
  { title: "Apply", text: "Send your details through the form below, or email your CV to our team." },
  { title: "Review", text: "We read every application and match your experience with our current and upcoming projects." },
  { title: "Interview", text: "Shortlisted candidates meet our engineering team to talk through skills and site experience." },
  { title: "Welcome Aboard", text: "Successful candidates receive an offer and a proper site and safety induction." },
];

const openings = [
  { title: "MEP Project / Site Engineer", dept: "Projects & Operations", type: "Full-Time", location: "Dubai, UAE", summary: "Lead day-to-day HVAC, electrical, plumbing and firefighting works on site. You will coordinate with supervisors and foremen, follow approved drawings and see inspections through to handover." },
  { title: "MEP Design & BIM Engineer", dept: "Engineering & BIM", type: "Full-Time", location: "Dubai, UAE", summary: "Prepare concept and detailed MEP designs, 3D models and coordinated shop drawings, and support authority approval submissions." },
  { title: "Quantity Surveyor / Estimation Engineer", dept: "Commercial & Procurement", type: "Full-Time", location: "Dubai, UAE", summary: "Prepare accurate MEP take-offs and estimates, compare supplier offers and support tender submissions and procurement." },
  { title: "HSE Officer / QA-QC Engineer", dept: "HSE & QA/QC", type: "Full-Time", location: "Dubai, UAE", summary: "Keep our sites safe and our work right first time through inspections, site audits, toolbox talks and complete handover records." },
];

const hrLines = [
  { k: "careers.l1", icon: "fa-envelope-open", label: "Send Your CV", value: company.email, href: `mailto:${company.email}?subject=Career%20Application%20-%20QMEP` },
  { k: "careers.l2", icon: "fa-phone-alt", label: "Dubai Office", value: company.phone, href: company.phoneHref },
  { k: "careers.l3", icon: "fa-whatsapp", brand: true, label: "Mobile / WhatsApp", value: company.mobile, href: company.whatsappCareersHref },
  { k: "careers.l4", icon: "fa-map-marker-alt", label: "Work Location", value: company.address },
];

export function CareersPage() {
  const [selectedRole, setSelectedRole] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const formRef = useRef<HTMLDivElement>(null);

  const pickRole = (role: string) => {
    setSelectedRole(role);
    setSent(false);
    setErr("");
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const name = v("name");
    const email = v("email");
    const phone = v("phone");
    const location = v("location");
    const role = v("role");
    const expRaw = v("experience");
    const details = v("details");
    if (v("website")) { setSent(true); return; } // honeypot

    if (!name || !phone || !location || !role || !details) {
      setErr("Please fill in all required fields.");
      return;
    }
    if (expRaw !== "") {
      const yrs = Number(expRaw);
      if (!Number.isFinite(yrs) || yrs < 0 || yrs > 50) {
        setErr("Please enter valid years of experience (0 to 50).");
        return;
      }
    }

    setBusy(true);
    setErr("");
    const { supabase } = await import("@/integrations/supabase/client");
    const { error } = await supabase.from("quote_requests").insert({
      name,
      company: expRaw ? `${expRaw} yrs experience` : "Career Applicant",
      phone,
      email: email || null,
      location,
      service: `Career — ${role}`,
      property_type: "Career Application",
      details,
    });
    setBusy(false);
    if (error) setErr("Sorry, we couldn't submit your application. Please try again or email your CV directly.");
    else setSent(true);
  };

  const h = { height: 55 };

  return (
    <>
      <PageHeader k="careers" title="Careers" crumb="Careers" image={about2Asset.url} />

      <Reveal as="div" className="band py-5 crx">
        <span className="ab-gridbg" aria-hidden="true" />
        <div className="container position-relative crx-split"><div className="crx-photo"><img src="/media/hero-2.webp" alt="QMEP team" loading="lazy" decoding="async" width={1536} height={1024} /><div><strong>Real MEP Projects. Across the UAE.</strong><span>HVAC • Electrical • Plumbing • Fire Fighting</span></div></div><div className="crx-main">
          <SectionTitle k="careers.intro" kicker="Join Our Team" title="Build Your Career With QMEP" />
          <p className="text-center mx-auto mb-5 rx-up crx-lead" style={dl(300, { maxWidth: 820 })}>
            <T k="careers.intro.text" d="Our strength is our people: an experienced engineering team, a skilled workforce and dedicated professionals who take pride in quality work delivered on time. If you want to grow your career on real MEP projects across the UAE, we would like to hear from you." />
          </p>
          <div className="row g-4">
            {pillars.map((p, i) => (
              <div key={p.title} className="col-lg-6 col-md-6">
                <div className="rx-up h-100" style={dl(350 + i * 120)}>
                  <div className="crx-pillar h-100">
                    <Qi name={p.icon} className="crx-qi" />
                    <h3 className="mb-2"><T k={`careers.pillar.${i}.title`} d={p.title} line /></h3>
                    <p className="mb-0"><T k={`careers.pillar.${i}.text`} d={p.text} /></p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="crx-steps rx-up" style={dl(700)}>
            <h3 className="crx-steps-title"><T k="careers.steps.title" d="How We Hire" line /></h3>
            <ol className="crx-steps-list">
              {hiringSteps.map((st, i) => (
                <li key={st.title}>
                  <span className="crx-step-num">{String(i + 1).padStart(2, "0")}</span>
                  <strong><T k={`careers.step.${i}.title`} d={st.title} line /></strong>
                  <p className="mb-0"><T k={`careers.step.${i}.text`} d={st.text} /></p>
                </li>
              ))}
            </ol>
          </div></div>
        </div>
      </Reveal>

      <Reveal as="div" className="band py-5 bg-light crx-roles">
        <div className="container">
          <SectionTitle k="careers.openings" kicker="Current Openings" title="Explore Open Positions" />
          <div className="row g-4">
            {openings.map((job, i) => (
              <div key={job.title} className="col-lg-6">
                <div className="rx-up h-100" style={dl(200 + i * 100)}>
                  <article className="crx-job h-100">
                    <div className="crx-job-meta">
                      <span><i className="fa fa-layer-group me-1"></i><T k={`careers.job.${i}.dept`} d={job.dept} line /></span>
                      <span><i className="fa fa-briefcase me-1"></i><T k={`careers.job.${i}.type`} d={job.type} line /></span>
                      <span><i className="fa fa-map-marker-alt me-1"></i><T k={`careers.job.${i}.location`} d={job.location} line /></span>
                    </div>
                    <h3 className="crx-job-title"><T k={`careers.job.${i}.title`} d={job.title} line /></h3>
                    <p className="crx-job-summary"><T k={`careers.job.${i}.summary`} d={job.summary} /></p>
                    <button type="button" className="btn btn-primary px-4 py-2 crx-apply-btn" onClick={() => pickRole(job.title)}>
                      <T k={`careers.job.${i}.btn`} d="Apply Now" line /> <i className="fa fa-arrow-right ms-2"></i>
                    </button>
                  </article>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal as="div" className="band py-5 ctx">
        <div ref={formRef} id="apply" className="container position-relative crx-apply">
          <div className="row g-5">
            <div className="col-lg-5">
              <p className="section-title rx-left" style={dl(0)}><T k="careers.apply.kicker" d="Apply Now" line /></p>
              <h2 className="display-5 mb-4"><Words k="careers.apply.title" d="Start Your Application" /></h2>
              <p className="mb-4 rx-up" style={dl(300)}>
                <T k="careers.apply.lead" d="Fill in the form or email your CV to our team. If your role is not listed above, send a general application: we are always glad to meet skilled engineers, supervisors and technicians." />
              </p>
              <div className="row g-4">
                {hrLines.map((l, n) => (
                  <div key={l.k} className="col-12 rx-left" style={dl(380 + n * 90)}>
                    <ContactLine bare k={l.k} icon={l.icon} brand={l.brand} label={l.label} value={l.value} href={l.href} />
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-7">
              <div className="rx-zoom" style={dl(250)}>
                {sent ? (
                  <div className="qt-form qt-thanks text-center h-100 d-flex flex-column justify-content-center">
                    <i className="fa fa-check-circle fa-4x text-primary mb-4"></i>
                    <h3><T k="careers.form.thanksTitle" d="Application Received!" line /></h3>
                    <p className="mb-3"><T k="careers.form.thanksText" d="Thank you for your interest in joining QMEP. Our team will review your profile and get in touch if your experience matches an opening." /></p>
                    <div>
                      <button type="button" className="btn btn-outline-primary px-4" onClick={() => setSent(false)}>Submit Another Application</button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={submit} className="qt-form row g-3 mx-0">
                    <div className="col-12 qt-form-head">
                      <span className="qt-form-tag"><T k="careers.form.tag" d="Candidate Profile" line /></span>
                      <h3 className="mb-1"><T k="careers.form.title" d="Tell Us About Your Experience" /></h3>
                      <p className="mb-0"><T k="careers.form.note" d="Fill in your details below and include a link to your CV or portfolio if available." /></p>
                    </div>
                    <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
                    <div className="col-12 col-sm-6"><input name="name" required maxLength={120} className="form-control" placeholder="Full Name" style={h} aria-label="Full Name" autoComplete="name" /></div>
                    <div className="col-12 col-sm-6"><input name="email" required maxLength={200} type="email" inputMode="email" className="form-control" placeholder="Email Address" style={h} aria-label="Email Address" autoComplete="email" /></div>
                    <div className="col-12 col-sm-6"><input name="phone" required minLength={7} maxLength={40} pattern="[+0-9][0-9\s\-()]{6,}" title="Enter a valid phone number" type="tel" inputMode="tel" className="form-control" placeholder="Phone Number" style={h} aria-label="Phone Number" autoComplete="tel" /></div>
                    <div className="col-12 col-sm-6"><input name="location" required maxLength={120} className="form-control" placeholder="Current Location" style={h} aria-label="Current Location" autoComplete="address-level2" /></div>
                    <div className="col-12 col-sm-7">
                      <select name="role" required className="form-select" style={h} aria-label="Position applying for" value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
                        <option value="" disabled>Position Applying For</option>
                        {openings.map((job) => <option key={job.title} value={job.title}>{job.title}</option>)}
                        <option value="General Application">General Application</option>
                      </select>
                    </div>
                    <div className="col-12 col-sm-5">
                      <input name="experience" type="number" min={0} max={50} step={1} inputMode="numeric" className="form-control" placeholder="Years of Experience" style={h} aria-label="Years of Experience" />
                    </div>
                    <div className="col-12">
                      <textarea name="details" required maxLength={3000} className="form-control" rows={5} aria-label="Experience summary and CV link" placeholder="Brief summary of your MEP experience, key projects, and CV link"></textarea>
                    </div>
                    {err && <div className="col-12 text-danger" role="alert">{err}</div>}
                    <div className="col-12">
                      <button className="btn btn-primary w-100 py-3" type="submit" disabled={busy}>
                        {busy ? "Submitting…" : <T k="careers.form.button" d="Submit Application" line />}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </>
  );
}