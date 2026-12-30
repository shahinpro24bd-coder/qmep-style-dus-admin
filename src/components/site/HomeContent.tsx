import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type KeyboardEvent as RKeyboardEvent } from "react";
import buildingsAsset from "@/assets/buildings.webp.asset.json";
import heritageVillageAsset from "@/assets/project-heritage-village.webp.asset.json";
import alWarqaAsset from "@/assets/project-al-warqa-g9.webp.asset.json";
import sushiWamaAsset from "@/assets/project-sushiwama.webp.asset.json";
import { selectedProjects } from "@/lib/projects";
import { Faq, Kicker, Process, QuoteSection, ServicesGrid, SplitTitle, WhoWeServe, WhyUs, useInView, REVEAL_MARGIN } from "@/components/site/Sections";
// PERMANENT HERO VIDEO LOCK (Shahin, 2026-12-23): the made worker/gauge
// background video below is the exact hero video Shahin confirmed
// ("Hya eitai, background e always play koro" + "Make Sure next time
// kokhono nije nije jeno eita change na hoye jay"). It must ALWAYS play
// in the hero background, full duration, looping. Do NOT change, rotate,
// CMS-override, or swap it for any other clip without Shahin's explicit
// order. Desktop/mobile are encodes of this same worker video only.
// Guarded by src/test/hero-video-lock.test.ts — changing these fails tests.
import heroVideoAsset from "@/assets/hero-qmep-worker-hd.mp4.asset.json";
import heroVideoMobileAsset from "@/assets/hero-qmep-worker-mobile-v4.mp4.asset.json";
import heroPosterAsset from "@/assets/hero-qmep-worker-poster.webp.asset.json";
// New sharp About video (2026-12-23): Shahin said the existing About video
// was very blurry ("onek jhapsha") and ordered a same-style sharp video.
// AI video generation is region-blocked, so this is a cinematic 8s seamless
// clearly-visible push-in/pan (v2: 16% zoom, owner said v1 looked static) made with ffmpeg from a sharp golden-hour rooftop
// engineer anchor. Faststart H.264: desktop portrait matched to the 5/6
// frame (1080x1296), mobile frame-matched (1080x900),
// visible-only playback preserved from the stutter fix.
import aboutVideoAsset from "@/assets/about-electromechanical-whole-enhanced.mp4.asset.json";
import aboutVideoMobileAsset from "@/assets/about-electromechanical-whole-enhanced-mobile.mp4.asset.json";
import aboutPosterAsset from "@/assets/about-electromechanical-whole-enhanced-poster.webp.asset.json";
import legacyAboutVideo from "@/assets/legacy/about-electromechanical.mp4.asset.json";
import legacyAboutPoster from "@/assets/legacy/about-electromechanical-poster.webp.asset.json";
import { SiteVideo } from "@/components/site/SiteVideo";
import { Qi, type QiName } from "@/components/site/Icons";

/** A saved admin value that is just an old built-in file counts as "not customised". */
const custom = (v: string, ...stale: string[]) => (v && !stale.includes(v) ? v : "");

import { T, Img, useEditable } from "@/lib/editable";


// About background circuit: grid rows/columns (64px cells) that carry travelling light pulses, and junction nodes that ping.

const aboutTitle = "Turnkey MEP Delivery, From Design to AMC.";

// Featured projects from QMEP Pre-Qualification Document (with real profile photography).
// All six selected projects, in portfolio order (01-06) — no numbering gap.
const featuredProjects = selectedProjects;

const audiences = [
  {
    img: alWarqaAsset.url, icon: "fa-city", title: "Developers", sub: "Residential & Commercial",
    text: "Turnkey MEP and interior fit-out solutions for residential villas, towers, commercial and industrial developments across the UAE.",
  },
  {
    img: buildingsAsset.url, icon: "fa-hard-hat", title: "Main Contractors", sub: "Coordinated Site Execution",
    text: "Disciplined electromechanical execution coordinated with approved drawings, authority regulations, project schedules and HSE standards.",
  },
  {
    img: heritageVillageAsset.url, icon: "fa-drafting-compass", title: "Consultants & Authorities", sub: "BIM & Compliance",
    text: "3D modelling, BIM coordination, technical submissions, authority approvals, TAB commissioning and seamless project handover.",
  },
  {
    img: sushiWamaAsset.url, icon: "fa-utensils", title: "Hospitality & Retail", sub: "Design & Build Fit-Out",
    text: "End-to-end restaurant, hotel, office and retail interior design, bespoke joinery and integrated MEP fit-out delivery.",
  },
];


// Hero headline: ONE fixed slogan permanently (owner order 2026-12-23 —
// nothing on the hero may change by itself; the old rotation is removed).
const HERO_SLOGAN = { k: "home.hero.h1", a: "Where Quality", b: "Meets", c: "Speed." };

function HeroTitle({ edit }: { edit: boolean }) {
  const s = HERO_SLOGAN;
  return (
    <h1 className={`hx-title hx-slogans${edit ? " is-edit" : ""}`}>
      <span className="hx-slogan is-on">
        <span className="hx-line"><span style={{ ["--d" as string]: "120ms" }}><T k={`${s.k}a`} d={s.a} line /></span></span>
        <span className="hx-line"><span style={{ ["--d" as string]: "220ms" }}><T k={`${s.k}b`} d={s.b} line /> <em className="hx-accent"><T k={`${s.k}c`} d={s.c} line /></em></span></span>
      </span>
    </h1>
  );
}

export function HomeContent() {
  const { edit, get, pick } = useEditable();
  const [tab, setTab] = useState(0);
  // Reveal the About section with a staggered animation once it scrolls into view.
  const abRef = useRef<HTMLElement>(null);
  const [abIn, setAbIn] = useState(false);
  useEffect(() => {
    const el = abRef.current;
    if (!el || typeof IntersectionObserver === "undefined") { setAbIn(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setAbIn(true); io.disconnect(); } }, { rootMargin: REVEAL_MARGIN });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // Scroll-linked motion: write the About section's scroll progress into CSS vars
  // (--abp 0→1 as it passes through the viewport, --abd 0 at centre → 1 at edges); CSS does the rest.
  useEffect(() => {
    const el = abRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let near = false;
    const update = () => {
      raf = 0;
      if (!near) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      el.style.setProperty("--abp", p.toFixed(4));
      el.style.setProperty("--abd", Math.min(1, Math.abs(p - 0.5) * 2).toFixed(4));
    };
    const onScroll = () => { if (near && !raf) raf = requestAnimationFrame(update); };
    // Only listen while the About section is near the viewport, so the
    // rest of the page scrolls without this handler/layout reads.
    const io = typeof IntersectionObserver === "undefined" ? undefined : new IntersectionObserver((es) => {
      near = es.some((e) => e.isIntersecting);
      if (near) onScroll();
    }, { rootMargin: "30% 0px" });
    if (io) io.observe(el); else { near = true; update(); }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { io?.disconnect(); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  // Core-services count (6) counts up once the About stats are on screen.
  // (Established 2007 is shown as
  // "Since 2007 / nearly 20 years" until the 20th anniversary.)
  // Stale CMS guard: an old saved "20" / "Years of Excellence" badge must
  // never resurface — established 2007 is "nearly 20 years", not 20+.
  const badgeSaved = get("home.about.badgeNum", "6").trim();
  // Hard clamp: a stale/corrupt CMS value (negative, huge, "20+") must never
  // render as an odd counter such as "-1051+" — fall back to the real count.
  const badgeParsed = /^\d+$/.test(badgeSaved) ? parseInt(badgeSaved, 10) : NaN;
  const badgeRaw = Number.isFinite(badgeParsed) && badgeParsed >= 1 && badgeParsed <= 99 && badgeParsed !== 20 ? String(badgeParsed) : "6";
  const badgeLbl1Saved = get("home.about.badge1", "Core MEP");
  const badgeLbl2Saved = get("home.about.badge2", "Services");
  const badgeStaleYears = /year|excellence/i.test(`${badgeLbl1Saved} ${badgeLbl2Saved}`);
  const badgeLbl1 = badgeStaleYears ? "Core MEP" : badgeLbl1Saved;
  const badgeLbl2 = badgeStaleYears ? "Services" : badgeLbl2Saved;
  const badgeTarget = /^\d+$/.test(badgeRaw.trim()) ? parseInt(badgeRaw, 10) : null;
  const hudRef = useRef<HTMLDivElement>(null);
  const [badgeCount, setBadgeCount] = useState<number | null>(null);
  useEffect(() => {
    const el = hudRef.current;
    if (edit || badgeTarget === null || !el || typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return; // already visible: just show the number
    // Final value stays rendered until the count actually starts, so a
    // missed/slow IntersectionObserver can never leave a stuck "0".
    let raf = 0;
    const io = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, Math.max(0, (t - t0) / 1600));
        setBadgeCount(Math.min(badgeTarget, Math.max(0, Math.round(badgeTarget * (1 - Math.pow(1 - k, 3))))));
        if (k < 1) raf = requestAnimationFrame(tick); else setBadgeCount(null);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.25, rootMargin: "0px 0px 20% 0px" });
    io.observe(el);
    return () => { io.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, [edit, badgeTarget]);
  const [pjRef, pjIn] = useInView<HTMLElement>(0.1);
  const cur = featuredProjects[tab]!;
  // WAI-ARIA tab pattern: arrows/Home/End move between project tabs.
  const onTabKey = (e: RKeyboardEvent<HTMLButtonElement>, n: number) => {
    const last = featuredProjects.length - 1;
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? (n + 1) % featuredProjects.length
      : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (n - 1 + featuredProjects.length) % featuredProjects.length
      : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setTab(next);
    document.getElementById(`pjx-tab-${next}`)?.focus();
  };
  return (
    <>
      {/* Hero — corporate MEP hero: dark navy overlay on the services video, centred-left copy, two CTAs, trust bar */}
      <section className="hx">
        <div className="hx-card">
          {/* Shahin's confirmed made worker/gauge background video, always:
              hardcoded assets above, no CMS/content override, plays in
              full and loops the same video forever. No rotation, no
              segment loop, no other clip, no source swap/remount. */}
          <SiteVideo priority className="hx-video" mp4={heroVideoAsset.url} mobile={heroVideoMobileAsset.url} poster={heroPosterAsset.url} />
          <div className="hx-shade" aria-hidden="true" />
          <div className="hx-grid" aria-hidden="true" />

          <div className="hx-body">
            <HeroTitle edit={edit} />
            <p className="hx-sub hx-in" style={{ ["--d" as string]: "380ms" }}>
              {(["Mechanical", "Electrical", "Plumbing"] as const).map((w, n) => (
                <span key={w} className="hx-sub-item"><T k={`home.hero.sub${n}`} d={w} line /></span>
              ))}
              <span className="hx-sub-item hx-sub-last"><T k="home.hero.sub3" d="MEP Contractor of Choice" line /></span>
            </p>
            <div className="hx-actions hx-in" style={{ ["--d" as string]: "500ms" }}>
              <Link to="/projects" className="hx-btn hx-btn-primary">
                <T k="home.hero.btn1" d="Explore Our Projects" line />
                <i className="fa fa-arrow-right" aria-hidden="true"></i>
              </Link>
              <Link to="/contact" className="hx-btn hx-btn-ghost"><T k="home.hero.btn2" d="Get In Touch" line /></Link>
            </div>
          </div>

          <ul className="hx-trust hx-in" style={{ ["--d" as string]: "680ms" }}>
            {[
              { icon: "fa-drafting-compass", t: "Established 2007", d: "Dubai-based MEP & interior contractor" },
              { icon: "fa-award", t: "6 Core Services", d: "HVAC, electrical, plumbing, fire, ELV & interiors" },
              { icon: "fa-cogs", t: "Turnkey Lifecycle", d: "Design & BIM through handover & maintenance" },
            ].map((x, n) => (
              <li key={x.t} className="hx-trust-item">
                <span className="hx-trust-ico" aria-hidden="true"><i className={`fa ${x.icon}`}></i></span>
                <span className="hx-trust-txt">
                  <strong><T k={`home.hero.trust${n}`} d={x.t} line /></strong>
                  <small><T k={`home.hero.trust${n}d`} d={x.d} line /></small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>


      {/* About — separated editorial band with on-site media and numbered pillars */}
      <section ref={abRef} className={`abx ${abIn || edit ? "is-in" : ""}`}>
        <div className="abx-bp" aria-hidden="true" />
        <span className="abx-ghost" aria-hidden="true">2007</span>
        <div className="container abx-wrap">
          <div className="abx-top">
            <div className="abx-copy">
              <div className="abx-kicker rv" style={{ ["--d" as string]: "0ms" }}><span className="abx-kicker-dot" aria-hidden="true" /><T k="home.about.kicker" d="About QMEP" line /></div>
              <h2 className={`abx-title ${edit ? "" : "abx-title-split"}`}>
                {edit ? <T k="home.about.title" d={aboutTitle} /> : (() => {
                  const w = get("home.about.title", aboutTitle).trim().split(/\s+/);
                  return w.map((word, wi) => (
                    <span key={wi}><span className="abx-w"><span style={{ ["--i" as string]: wi }}>{word}</span></span>{wi < w.length - 1 ? " " : ""}</span>
                  ));
                })()}
              </h2>
              <p className="abx-lead rv" style={{ ["--d" as string]: "300ms" }}><T k="home.about.lead" d="QMEP Electromechanical and Interior Works LLC is a professional electromechanical contracting company in the United Arab Emirates, with nearly 20 years of industry experience in delivering comprehensive Mechanical, Electrical and Plumbing (MEP) solutions for construction and development projects." /></p>
              <p className="abx-text rv" style={{ ["--d" as string]: "380ms" }}><T k="home.about.text" d="Established in 2007, QMEP provides integrated, turnkey MEP services covering the entire project lifecycle – from concept design, engineering and technical coordination through procurement, installation, testing, commissioning, handover and maintenance." /></p>
              <div className="abx-stats rv" style={{ ["--d" as string]: "460ms" }} ref={hudRef}>
                <div className="abx-stat"><span className="abx-stat-num">{badgeCount !== null ? badgeCount : edit ? <T k="home.about.badgeNum" d="6" line /> : badgeRaw}</span><span className="abx-stat-lbl">{edit ? <><T k="home.about.badge1" d="Core MEP" line /> <T k="home.about.badge2" d="Services" line /></> : <>{badgeLbl1} {badgeLbl2}</>}</span></div>
                <div className="abx-stat"><span className="abx-stat-num">2007</span><span className="abx-stat-lbl">Established in the UAE</span></div>
                <div className="abx-stat"><span className="abx-stat-num">360<sup>°</sup></span><span className="abx-stat-lbl">Turnkey MEP lifecycle</span></div>
              </div>
              <div className="abx-actions rv" style={{ ["--d" as string]: "560ms" }}>
                <Link className="abx-btn abx-btn-primary" to="/services"><span><T k="home.about.btn1" d="Discover Our Services" line /></span><span className="abx-btn-ico" aria-hidden="true"><i className="fa fa-arrow-right"></i></span></Link>
                <Link className="abx-btn abx-btn-ghost" to="/about"><T k="home.about.btn2" d="More About Us" line /></Link>
              </div>
            </div>

            <div className="abx-media">
              <div className="abx-frame rv" style={{ ["--d" as string]: "120ms" }}>
                <SiteVideo className="abx-video" mp4={custom(get("home.about.video", ""), legacyAboutVideo.url) || aboutVideoAsset.url} mobile={custom(get("home.about.video", ""), legacyAboutVideo.url) ? undefined : aboutVideoMobileAsset.url} poster={custom(get("home.about.img1", ""), legacyAboutPoster.url) || aboutPosterAsset.url} />
                <span className="abx-frame-shade" aria-hidden="true" />
                <span className="abx-live"><span className="abx-live-dot" /> <T k="home.about.live" d="On Site · UAE" line /></span>
                {edit && (
                  <button type="button" className="cms-hero-pick" onClick={() => pick("home.about.img1")}><i className="fa fa-image me-2"></i>Change video poster</button>
                )}
              </div>
              <div className="abx-emblem rv" style={{ ["--d" as string]: "420ms" }}>
                <span className="abx-emblem-ring" aria-hidden="true" />
                <span className="abx-emblem-text">
                  <small>Since</small>
                  <strong>2007</strong>
                  <small>Dubai · UAE</small>
                </span>
              </div>
              <div className="abx-chip rv" style={{ ["--d" as string]: "520ms" }}>
                <span className="abx-chip-ico" aria-hidden="true"><i className="fa fa-bolt"></i></span>
                <span><strong>Where Quality</strong><small>Meets Speed</small></span>
              </div>
            </div>
          </div>

          <ul className="abx-pils">
            {([
              { icon: "quality", text: "Quality Excellence", note: "Workmanship & technical compliance" },
              { icon: "speed", text: "Speed & Efficiency", note: "Delivered on time and on budget" },
              { icon: "engineering", text: "Engineering & BIM", note: "Experienced, skilled engineering team" },
              { icon: "partnership", text: "Lasting Client Relationships", note: "Dependable after-sales support" },
            ] satisfies { icon: QiName; text: string; note: string }[]).map((f, fi) => (
              <li key={f.text} className="abx-pil rv" style={{ ["--d" as string]: `${600 + fi * 90}ms` }}>
                <span className="abx-pil-no" aria-hidden="true">0{fi + 1}</span>
                <Qi name={f.icon} />
                <strong><T k={`home.about.f${fi}`} d={f.text} /></strong>
                <small><T k={`home.about.f${fi}n`} d={f.note} /></small>
                <span className="abx-pil-bar" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ServicesGrid />
      <WhyUs />

      {/* Project tabs — same tabs & content, modern animated layout */}
      <section ref={pjRef} className={`band mx pjx ${pjIn || edit ? "is-in" : ""}`}>
        <div className="wcx-fx" aria-hidden="true">
          <span className="wcx-gridbg" />
          <span className="wcx-orb wcx-orb-a" />
        </div>
        <div className="container position-relative">
          <div className="mx-head mx-center">
            <Kicker k="home.proj.kicker" d="Selected Project Experience" />
            <SplitTitle k="home.proj.title" d="Delivering Quality Across Complex Projects" className="display-5" />
          </div>
          <div className="row g-4">
            <div className="col-lg-4">
              <div className="pjx-tabs" role="tablist" aria-label="Featured projects">
                {featuredProjects.map((p, n) => (
                  <div key={p.id} className="mx-rv" style={{ ["--d" as string]: `${250 + n * 110}ms` }}>
                    <button type="button" role="tab" id={`pjx-tab-${n}`} aria-selected={tab === n} aria-controls="pjx-panel" tabIndex={tab === n ? 0 : -1} onClick={() => setTab(n)} onKeyDown={(e) => onTabKey(e, n)} className={`pjx-tab ${tab === n ? "is-active" : ""}`}>
                      <span className="pjx-tab-icon" aria-hidden="true"><i className={`fa ${p.icon}`}></i></span>
                      <span className="pjx-tab-text"><small>{p.code} · {p.sector}</small><strong><T k={`home.proj.tab${n}`} d={p.shortTitle} line /></strong></span>
                      <span className="pjx-tab-arrow" aria-hidden="true"><i className="fa fa-arrow-right"></i></span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-8 mx-rv" style={{ ["--d" as string]: "350ms" }}>
              <div className="pjx-panel" role="tabpanel" id="pjx-panel" aria-labelledby={`pjx-tab-${tab}`} tabIndex={0}>
                <div className="pjx-inner">
                  <div className="pjx-media" key={`m${tab}`}>
                    <Img k={`home.proj.${tab}.image`} d={cur.image} alt={cur.title} loading="eager" fetchPriority="auto" decoding="async" width={1000} height={625} />
                    <span className="pjx-chip"><span className="pjx-chip-dot" />{cur.location}</span>
                  </div>
                  <div className="pjx-body" key={`b${tab}`}>
                    <h3 className="pjx-title" style={{ ["--d" as string]: "150ms" }}><T k={`home.proj.${tab}.title`} d={cur.title} /></h3>
                    <p className="pjx-meta" style={{ ["--d" as string]: "200ms" }}>
                      <span>{cur.sector}</span><span aria-hidden="true">·</span><span>{cur.location}</span><span aria-hidden="true">·</span>
                      <span>{cur.scope.length} <T k="home.proj.scopeItems" d="scope items delivered" line /></span>
                      {cur.projectType && <><span aria-hidden="true">·</span><span>{cur.projectType}</span></>}
                    </p>
                    <p className="pjx-text" style={{ ["--d" as string]: "250ms" }}><T k={`home.proj.${tab}.overview`} d={cur.overview} /></p>
                    <ul className="pjx-list" style={{ ["--d" as string]: "300ms" }}>
                      {cur.scope.slice(0, 3).map((it, j) => (
                        <li key={j} style={{ ["--d" as string]: `${380 + j * 110}ms` }}><span className="pjx-tick" aria-hidden="true"><i className="fa fa-check"></i></span><span><T k={`home.proj.${tab}.scope.${j}`} d={it} /></span></li>
                      ))}
                    </ul>
                    <Link to="/projects/$slug" params={{ slug: cur.id }} className="abm-btn abm-btn-primary" style={{ ["--d" as string]: "650ms" }}>
                      <span><T k="home.proj.btn" d="View This Project" line /></span>
                      <span className="abm-btn-ico" aria-hidden="true"><i className="fa fa-arrow-right"></i></span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="pjx-proof" aria-label="Authority compliance process">
            <strong><T k="home.proj.proofTitle" d="Approvals & inspections we coordinate" line /></strong>
            {["Technical submissions & BIM coordination", "Authority inspections & clearances", "TAB, testing & commissioning", "Handover documentation"].map((x, j) => (
              <span key={x}><i className="fa fa-check" aria-hidden="true"></i><T k={`home.proj.proof${j}`} d={x} line /></span>
            ))}
            <p className="pjx-proof-note"><T k="home.proj.proofNote" d="Selected scope across healthcare, heritage, residential and hospitality projects in Dubai and Abu Dhabi — full scope on each project page." /></p>
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <WhoWeServe audiences={audiences} />


      <Process />
      <QuoteSection />
      <Faq />
    </>
  );
}
