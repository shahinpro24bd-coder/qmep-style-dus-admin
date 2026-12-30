import { Link } from "@tanstack/react-router";
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";
import servicesVideoAsset from "@/assets/services-bg-hd.mp4.asset.json";
import servicesPosterAsset from "@/assets/services-bg-hd-poster.webp.asset.json";
import whyVideoAsset from "@/assets/why-engineer-hd.mp4.asset.json";
import whyPosterAsset from "@/assets/why-engineer-hd-poster.webp.asset.json";
import legacyWhyPoster from "@/assets/legacy/why-engineer-poster.jpg.asset.json";
import { SiteVideo } from "@/components/site/SiteVideo";
import { company, faqs, processSteps, services, whyUs } from "@/lib/site";
import about1Asset from "@/assets/about-1.webp.asset.json";
import qmepLogoAsset from "@/assets/qmep-logo.png.asset.json";
const about1 = about1Asset.url;
import whySubAsset from "@/assets/why-sub.webp.asset.json";
const whySub = whySubAsset.url;
import { T, Img, useEditable } from "@/lib/editable";
import { Qi, hasQi } from "@/components/site/Icons";

export function ServicesGrid() {
  const { edit, get } = useEditable();
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  // Reveal the cards (and start the background video) once the section scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setInView(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setInView(true); io.disconnect(); } }, { rootMargin: REVEAL_MARGIN });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const title = get("svcgrid.title", "Comprehensive Engineering Solutions");
  const words = title.split(/\s+/).filter(Boolean);
  const names = services.map((s) => s.title);

  return (
    <section ref={ref} className={`band svc3 ${inView || edit ? "is-in" : ""}`}>
      <div className="svc3-fx" aria-hidden="true">
        <SiteVideo className="svc3-video" mp4={servicesVideoAsset.url} poster={servicesPosterAsset.url} />
        <span className="svc3-wash" />
        <span className="svc3-gridbg" />
        <span className="svc3-orb svc3-orb-a" />
        <span className="svc3-orb svc3-orb-b" />
      </div>

      <div className="container position-relative">
        <div className="svc3-head">
          <span className="svc3-kicker"><span className="svc3-kicker-dot" /><T k="svcgrid.kicker" d="Our Services" line /></span>
          <h2 className="svc3-title">
            {edit ? <T k="svcgrid.title" d="Comprehensive Engineering Solutions" /> : words.map((w, n) => (
              <span key={n}><span className={`svc3-word${n === words.length - 1 ? " svc3-word-gold" : ""}`}><span style={{ ["--w" as string]: n }}>{w}</span></span>{n < words.length - 1 ? " " : ""}</span>
            ))}
          </h2>
          <p className="svc3-lead"><T k="svcgrid.lead" d="QMEP Electromechanical and Interior Works LLC provides integrated engineering, MEP and interior fit-out solutions — from concept design and BIM coordination to procurement, installation, testing, commissioning and maintenance." /></p>
        </div>

        <div className="row g-4 svc3-row">
          {services.map((s, i) => (
            <div key={s.slug} className="col-lg-4 col-md-6 svc3-item" style={{ ["--i" as string]: i }}>
              <Link to="/services/$slug" params={{ slug: s.slug }} className="svc3-card">
                <span className="svc3-media">
                  <Img k={`services.${i}.image`} d={s.image} className="svc3-img" alt={s.title} loading="eager" fetchPriority="auto" decoding="async" width={600} height={900} />
                  <span className="svc3-media-shade" aria-hidden="true" />
                  <span className="svc3-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  {hasQi(s.slug) ? <Qi name={s.slug} className="svc3-qi" /> : <span className="svc3-icon"><i className={`fa ${s.icon}`}></i></span>}
                </span>
                <span className="svc3-body">
                  <h3 className="svc3-ctitle"><T k={`services.${i}.title`} d={s.title} /></h3>
                  <span className="svc3-text"><T k={`services.${i}.summary`} d={s.summary} /></span>
                  <span className="svc3-foot">
                    <span className="svc3-more"><T k="svcgrid.more" d="Read More" line /></span>
                    <span className="svc3-arrow" aria-hidden="true"><i className="fa fa-arrow-right"></i></span>
                  </span>
                </span>
              </Link>
            </div>
          ))}
        </div>

        <div className="svc3-help">
          <span className="svc3-help-icon"><i className="fa fa-headset"></i></span>
          <span className="svc3-help-text">
            <strong><T k="svcgrid.helpTitle" d="Not sure which service you need?" line /></strong>
            <small><T k="svcgrid.helpText" d="Tell us about your project — our team will advise on the right solution." /></small>
          </span>
          <div className="svc3-help-actions">
            <Link to="/contact" className="btn svc3-help-btn py-3 px-4"><T k="svcgrid.helpBtn" d="Talk To Our Team" line /><i className="fa fa-arrow-right ms-2"></i></Link>
            <a href={company.whatsappHref} target="_blank" rel="noreferrer" className="btn svc3-wa py-3 px-4"><i className="fab fa-whatsapp me-2"></i>WhatsApp</a>
          </div>
        </div>
      </div>

      <div className="svc3-marquee" aria-hidden="true">
        <div className="svc3-track">
          {[...names, ...names].map((n, j) => <span key={j}>{n}<i className="fa fa-asterisk"></i></span>)}
        </div>
      </div>
    </section>
  );
}

// Sections start their entrance slightly before they scroll into view, so content is already
// showing when the visitor reaches it instead of popping in late.
export const REVEAL_MARGIN = "0px 0px 40% 0px";

// Adds "is-in" once the element nears the viewport, so CSS can play its entrance animation.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function useInView<T extends Element>(_threshold = 0) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setInView(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setInView(true); io.disconnect(); } }, { rootMargin: REVEAL_MARGIN });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView] as const;
}

/** True only while the element is actually on screen (unlike useInView's
 *  one-way latch) — used to stop auto-advance timers re-rendering sections
 *  the visitor has scrolled past, which caused scroll jank. */
export function useOnScreen<T extends Element>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setOn(true); return; }
    const io = new IntersectionObserver((es) => setOn(es.some((e) => e.isIntersecting)), { rootMargin: "10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, on] as const;
}

export function WhyUs() {
  const { edit, get, pick } = useEditable();
  const [ref, inView] = useInView<HTMLElement>(0.12);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const titleD = "MEP Contractor of Choice";
  const words = get("why.title", titleD).split(/\s+/).filter(Boolean);
  const feats = whyUs.slice(0, 4);
  // Proof beside each claim, from facts already stated on the site
  // (FAQ policies, process steps, founding year, DLP/O&M/AMC scope).
  const proofs = [
    "QA/QC engineers and HSE officers on site",
    "BIM coordination through TAB and handover",
    "Established in Dubai in 2007",
    "DLP, O&M and AMC support after handover",
  ];
  const CYCLE = 4000;

  // Highlight one feature card at a time; hovering a card takes over and pauses the cycle.
  useEffect(() => {
    if (!inView || paused || edit) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % feats.length), CYCLE);
    return () => window.clearTimeout(t);
  }, [inView, paused, edit, active, feats.length]);

  // Cursor spotlight on cards and a gentle 3D tilt on the photo stack (mouse only).
  const spot = (e: RPointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const tilt = (e: RPointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--ry", `${x * 7}deg`);
    e.currentTarget.style.setProperty("--rx", `${y * -7}deg`);
  };
  const untilt = (e: RPointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--ry", "0deg");
    e.currentTarget.style.setProperty("--rx", "0deg");
  };

  return (
    <section ref={ref} className={`band wcx ${inView || edit ? "is-in" : ""} ${paused ? "is-paused" : ""}`}>
      <div className="wcx-fx" aria-hidden="true">
        <span className="wcx-gridbg" />
        <span className="wcx-orb wcx-orb-a" />
        <span className="wcx-orb wcx-orb-b" />
        <span className="wcx-mark">WHY QMEP</span>
        {Array.from({ length: 10 }).map((_, n) => (
          <span key={n} className="wcx-pt" style={{ ["--x" as string]: `${(n * 37 + 7) % 100}%`, ["--t" as string]: `${9 + (n % 4) * 3}s`, ["--dl" as string]: `${-n * 1.7}s`, ["--s" as string]: `${4 + (n % 3) * 3}px` }} />
        ))}
      </div>
      <div className="container position-relative">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <span className="svx-kicker wcx-rv" style={{ ["--d" as string]: "0ms" }}><span className="svx-kicker-dot" /><T k="why.kicker" d="Why Choose QMEP?" line /></span>
            <h2 className="display-5 wcx-title">
              {edit ? <T k="why.title" d={titleD} /> : words.map((w, n) => (
                <span key={n}><span className={`svx-word ${n >= words.length - 2 ? "wcx-hl" : ""}`}><span style={{ ["--w" as string]: n }}>{w}</span></span>{n < words.length - 1 ? " " : ""}</span>
              ))}
            </h2>
            <p className="wcx-lead wcx-rv" style={{ ["--d" as string]: "450ms" }}><T k="why.lead" d="From healthcare and hospitality to residential and commercial projects, QMEP delivers turnkey MEP and interior fit-out across Dubai and the wider UAE — design and BIM through TAB, handover and AMC." /></p>
            <div className="row g-3" onPointerLeave={() => setPaused(false)}>
              {feats.map((w, i) => (
                <div key={w.title} className="col-sm-6 wcx-rv" style={{ ["--d" as string]: `${550 + i * 120}ms` }}>
                  <div
                    className={`wcx-card ${active === i ? "is-active" : ""}`}
                    onPointerEnter={() => { setActive(i); setPaused(true); }}
                    onPointerMove={spot}
                  >
                    <span className="wcx-card-spot" aria-hidden="true" />
                    <div className="wcx-card-top">
                      <span className="wcx-icon"><span className="wcx-icon-ring" aria-hidden="true" /><i className={`fa ${w.icon}`}></i></span>
                      <span className="wcx-num">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="wcx-ctitle"><T k={`why.${i}.title`} d={w.title} /></h3>
                    <p className="wcx-text"><T k={`why.${i}.text`} d={w.text} /></p>
                    <p className="wcx-proof"><i className="fa fa-check" aria-hidden="true"></i><T k={`why.proof${i}`} d={proofs[i]!} line /></p>
                    <span className="wcx-big" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    {active === i && <span key={active} className="wcx-prog" style={{ ["--cy" as string]: `${CYCLE}ms` }} aria-hidden="true" />}
                  </div>
                </div>
              ))}
            </div>
            <div className="wcx-dots wcx-rv" style={{ ["--d" as string]: "1000ms" }} aria-hidden="true">
              {feats.map((_, i) => <span key={i} className={active === i ? "is-on" : ""} />)}
            </div>
            <div className="d-flex flex-wrap gap-3 mt-4 wcx-rv" style={{ ["--d" as string]: "1080ms" }}>
              <Link to="/about" className="btn btn-primary py-3 px-4 wcx-btn"><T k="why.btn" d="More About Our Company" line /><i className="fa fa-arrow-right ms-2"></i></Link>
              <a href={company.whatsappHref} target="_blank" rel="noreferrer" className="why-btn-ghost btn py-3 px-4 wcx-wa">
                <i className="fab fa-whatsapp me-2"></i><T k="why.wa" d="Chat on WhatsApp" line />
              </a>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="wcx-media" onPointerMove={tilt} onPointerLeave={untilt}>
              <span className="wcx-ring wcx-rv" style={{ ["--d" as string]: "300ms" }} aria-hidden="true" />
              <span className="wcx-dotgrid wcx-rv" style={{ ["--d" as string]: "350ms" }} aria-hidden="true" />
              <div className="wcx-stage">
                <div className="wcx-frame wcx-rv" style={{ ["--d" as string]: "150ms" }}>
                  <div className="wcx-frame-inner">
                    <SiteVideo className="wcx-video" mp4={whyVideoAsset.url} poster={(() => { const v = get("why.img1", ""); return v && v !== legacyWhyPoster.url ? v : whyPosterAsset.url; })()} />
                    <span className="wcx-scan" aria-hidden="true" />
                    <span className="wcx-corner wcx-c-tl" aria-hidden="true" />
                    <span className="wcx-corner wcx-c-tr" aria-hidden="true" />
                    <span className="wcx-corner wcx-c-bl" aria-hidden="true" />
                    <span className="wcx-corner wcx-c-br" aria-hidden="true" />
                    <span className="wcx-chip"><span className="wcx-chip-dot" /><T k="why.chip" d="Site Inspection · UAE" line /></span>
                    {edit && (
                      <button type="button" className="cms-hero-pick" onClick={() => pick("why.img1")}><i className="fa fa-image me-2"></i>Change video poster</button>
                    )}
                  </div>
                </div>
                <div className="wcx-sub-wrap wcx-rv" style={{ ["--d" as string]: "400ms" }}>
                  <Img k="why.img2" d={whySub} loading="eager" className="wcx-sub" alt="QMEP engineers inspecting chilled water pipework on site" />
                </div>
                <a className="wcx-call wcx-rv" style={{ ["--d" as string]: "550ms" }} href={company.phoneHref}>
                  <span className="wcx-call-icon"><span className="wcx-call-pulse" aria-hidden="true" /><i className="fa fa-phone-alt"></i></span>
                  <span className="wcx-call-text"><small>Call Our Team</small><strong>{company.phone}</strong></span>
                </a>
                <div className="wcx-checks wcx-rv" style={{ ["--d" as string]: "700ms" }}>
                  {whyUs.slice(4, 7).map((w, j) => (
                    <div key={w.title} className="wcx-check" style={{ ["--c" as string]: j }}>
                      <span className="wcx-check-tick" aria-hidden="true">
                        <svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" /></svg>
                      </span>
                      <span><T k={`why.${j + 4}.title`} d={w.title} line /></span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Section heading whose words slide up one by one when its `.mx` section scrolls into view. */
export function SplitTitle({ k, d, className = "", as: Tag = "h2" }: { k?: string | undefined; d: string; className?: string; as?: "h1" | "h2" }) {
  const { edit, get } = useEditable();
  const words = (k ? get(k, d) : d).split(/\s+/).filter(Boolean);
  return (
    <Tag className={`mx-title ${className}`}>
      {edit ? <T k={k} d={d} /> : words.map((w, n) => (
        <span key={n}><span className="svx-word"><span style={{ ["--w" as string]: n }}>{w}</span></span>{n < words.length - 1 ? " " : ""}</span>
      ))}
    </Tag>
  );
}

/** Pill label above a section heading, with a pulsing dot. */
export function Kicker({ k, d }: { k?: string | undefined; d: string }) {
  return <span className="svx-kicker"><span className="svx-kicker-dot" /><T k={k} d={d} line /></span>;
}

type Audience = { img: string; title: string; sub: string; icon: string; text: string };

function WhoHead({ prefix }: { prefix: string }) {
  const { edit, get } = useEditable();
  const title = get("aud.title", "Developers, Main Contractors, Consultants & Project Owners");
  const words = title.split(/\s+/).filter(Boolean);
  return (
    <div className={`${prefix}-head`}>
      <span className={`${prefix}-kicker`}><span className={`${prefix}-kicker-dot`} /><T k="aud.kicker" d="Who We Work With" line /></span>
      <h2 className={`${prefix}-title`}>
        {edit ? <T k="aud.title" d="Developers, Main Contractors, Consultants & Project Owners" /> : words.map((w, n) => (
          <span key={n}><span className={`${prefix}-word${n >= words.length - 2 ? ` ${prefix}-word-gold` : ""}`}><span style={{ ["--w" as string]: n }}>{w}</span></span>{n < words.length - 1 ? " " : ""}</span>
        ))}
      </h2>
      <p className={`${prefix}-lead`}><T k="aud.lead" d="Our multidisciplinary capabilities deliver efficient, reliable and compliant building services across residential, commercial, hospitality, healthcare, heritage and industrial developments." /></p>
    </div>
  );
}

/* Option 4 — Glassmorphism over a blurred photo backdrop */
function WhoGlass({ audiences }: { audiences: Audience[] }) {
  const { edit } = useEditable();
  const [ref, inView] = useInView<HTMLElement>(0.05);
  return (
    <section ref={ref} className={`band wwg ${inView || edit ? "is-in" : ""}`}>
      <div className="wwg-bg" aria-hidden="true">
        <Img k="aud.1.img" d={audiences[1].img} className="wwg-bg-img" alt="" />
        <span className="wwg-shade" />
        <span className="wwg-orb wwg-orb-a" />
        <span className="wwg-orb wwg-orb-b" />
      </div>
      <div className="container position-relative">
        <WhoHead prefix="wwg" />
        <div className="wwg-grid">
          {audiences.map((a, i) => (
            <article key={a.title} className="wwg-card" style={{ ["--i" as string]: i }}>
              <span className="wwg-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="wwg-icon"><i className={`fa ${a.icon}`}></i></span>
              <span className="wwg-sub"><T k={i === 1 ? "aud.1.sub2" : `aud.${i}.sub`} d={a.sub} line /></span>
              <h3 className="wwg-ptitle"><T k={`aud.${i}.title`} d={a.title} /></h3>
              <p className="wwg-text"><T k={`aud.${i}.text`} d={a.text} /></p>
              <span className="wwg-foot">
                <span className="wwg-bar" aria-hidden="true" />
                <a className="wwg-call" href={company.phoneHref} aria-label={`Call our team about ${a.title}`}>
                  <i className="fa fa-phone-alt"></i>
                </a>
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Option 7 — Hexagon honeycomb */
function WhoHex({ audiences }: { audiences: Audience[] }) {
  const { edit } = useEditable();
  const [ref, inView] = useInView<HTMLElement>(0.05);
  const [screenRef, onScreen] = useOnScreen<HTMLElement>();
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (edit || paused || !onScreen) return;
    if (typeof window !== "undefined" && (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(max-width: 991.98px)").matches)) return;
    const t = setInterval(() => { if (!document.hidden) setActive((v) => (v + 1) % audiences.length); }, 4200);
    return () => clearInterval(t);
  }, [edit, paused, onScreen, audiences.length]);
  const a = audiences[active];
  return (
    <section ref={(el) => { ref.current = el; screenRef.current = el; }} className={`band wwhx ${inView || edit ? "is-in" : ""}`}>
      <div className="wwhx-fx" aria-hidden="true">
        <span className="wwhx-gridbg" />
        <span className="wwhx-orb wwhx-orb-a" />
        <span className="wwhx-orb wwhx-orb-b" />
      </div>
      <div className="container position-relative">
        <WhoHead prefix="wwhx" />
        <div className="wwhx-stage">
          {audiences.map((item, i) => {
            const slot = active === i ? "center" : ["tl", "tr", "bc"][audiences.filter((_, j) => j !== active).indexOf(item)];
            return (
            <button
              key={item.title}
              type="button"
              className={`wwhx-hex wwhx-pos-${i} wwhx-slot-${slot}${active === i ? " is-active" : ""}`}
              style={{ ["--i" as string]: i }}
              onClick={() => { setActive(i); setPaused(true); }}
              onMouseEnter={() => { if (!edit) setActive(i); }}
              onFocus={() => setActive(i)}
              aria-pressed={active === i}
            >
              <span className="wwhx-photo">
                <Img k={`aud.${i}.img`} d={item.img} loading="eager" className="wwhx-img" alt={item.title} />
                <span className="wwhx-shine" aria-hidden="true" />
              </span>
              <span className="wwhx-label">
                <i className={`fa ${item.icon}`}></i>
                <span><T k={`aud.${i}.title`} d={item.title} line /></span>
              </span>
            </button>
            );
          })}
        </div>
        <div className="wwhx-detail" key={active}>
          <span className="wwhx-detail-icon"><i className={`fa ${a.icon}`}></i></span>
          <span className="wwhx-detail-sub"><T k={active === 1 ? "aud.1.sub2" : `aud.${active}.sub`} d={a.sub} line /></span>
          <h3 className="wwhx-detail-title"><T k={`aud.${active}.title`} d={a.title} /></h3>
          <p className="wwhx-detail-text"><T k={`aud.${active}.text`} d={a.text} /></p>
          <span className="wwhx-detail-foot">
            <span className="wwhx-dots" aria-hidden="true">
              {audiences.map((item, i) => (
                <span key={item.title} className={active === i ? "is-on" : ""} />
              ))}
            </span>
            <a className="wwhx-call" href={company.phoneHref}>
              <span className="wwhx-call-icon"><i className="fa fa-phone-alt"></i></span>
              <span className="wwhx-call-text"><small>Call Our Team</small><strong>{company.phone}</strong></span>
            </a>
          </span>
        </div>
      </div>
    </section>
  );
}

/* Option 8 — Sticky photo that crossfades as audience blocks scroll */
function WhoSticky({ audiences }: { audiences: Audience[] }) {
  const { edit } = useEditable();
  const [ref, inView] = useInView<HTMLElement>(0.03);
  const [active, setActive] = useState(0);
  const blockRefs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i || 0));
      });
    }, { rootMargin: "-42% 0px -42% 0px" });
    blockRefs.current.forEach((el) => { if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <section ref={ref} className={`band wwst ${inView || edit ? "is-in" : ""}`}>
      <div className="wwst-fx" aria-hidden="true">
        <span className="wwst-gridbg" />
        <span className="wwst-orb wwst-orb-a" />
        <span className="wwst-orb wwst-orb-b" />
      </div>
      <div className="container position-relative">
        <WhoHead prefix="wwst" />
        <div className="wwst-split">
          <div className="wwst-photo">
            {audiences.map((item, i) => (
              <span key={item.title} className={`wwst-slide${active === i ? " is-on" : ""}`}>
                <Img k={`aud.${i}.img`} d={item.img} className="wwst-img" alt={item.title} />
              </span>
            ))}
            <span className="wwst-chip" key={active}>
              <i className={`fa ${audiences[active].icon}`}></i>
              <T k={active === 1 ? "aud.1.sub2" : `aud.${active}.sub`} d={audiences[active].sub} line />
            </span>
            <span className="wwst-progress" aria-hidden="true">
              <span style={{ width: `${((active + 1) / audiences.length) * 100}%` }} />
            </span>
          </div>
          <div className="wwst-col">
            {audiences.map((a, i) => (
              <article
                key={a.title}
                data-i={i}
                ref={(el) => { blockRefs.current[i] = el; }}
                className={`wwst-block${active === i ? " is-on" : ""}`}
                onMouseEnter={() => { if (!edit) setActive(i); }}
                onClick={() => setActive(i)}
              >
                <span className="wwst-index">{String(i + 1).padStart(2, "0")} <em>/ {String(audiences.length).padStart(2, "0")}</em></span>
                <span className="wwst-icon"><i className={`fa ${a.icon}`}></i></span>
                <span className="wwst-sub"><T k={i === 1 ? "aud.1.sub2" : `aud.${i}.sub`} d={a.sub} line /></span>
                <h3 className="wwst-ptitle"><T k={`aud.${i}.title`} d={a.title} /></h3>
                <p className="wwst-text"><T k={`aud.${i}.text`} d={a.text} /></p>
                <span className="wwst-foot">
                  <span className="wwst-bar" aria-hidden="true" />
                  <a className="wwst-call" href={company.phoneHref}>
                    <i className="fa fa-phone-alt"></i> {company.phone}
                  </a>
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhoWeServe({ audiences }: { audiences: Audience[] }) {
  // Preview switcher: ?ww=glass | hex | sticky (default glass).
  const [variant, setVariant] = useState("hex");
  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("ww");
    if (v === "hex" || v === "sticky" || v === "glass") setVariant(v);
  }, []);
  if (variant === "hex") return <WhoHex audiences={audiences} />;
  if (variant === "sticky") return <WhoSticky audiences={audiences} />;
  return <WhoGlass audiences={audiences} />;
}

const processIcons = ["fa-drafting-compass", "fa-truck-loading", "fa-tools", "fa-clipboard-check", "fa-shield-alt"];

export function Process() {
  const { edit, get } = useEditable();
  const [ref, inView] = useInView<HTMLElement>(0.08);
  const [screenRef, onScreen] = useOnScreen<HTMLElement>();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (edit || paused || !inView || !onScreen) return;
    if (typeof window !== "undefined" && (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(max-width: 991.98px)").matches)) return;
    const t = setInterval(() => { if (!document.hidden) setActive((v) => (v + 1) % processSteps.length); }, 3800);
    return () => clearInterval(t);
  }, [edit, paused, inView, onScreen]);
  const onStepKey = (e: RKeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = processSteps.length - 1;
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? (i + 1) % processSteps.length
      : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (i - 1 + processSteps.length) % processSteps.length
      : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault(); setActive(next); setPaused(true);
    document.getElementById(`prx-tab-${next}`)?.focus();
  };
  const title = get("prc.title", "Full Project Lifecycle Delivery");
  const words = title.split(/\s+/).filter(Boolean);
  const step = processSteps[active];
  return (
    <section ref={(el) => { ref.current = el; screenRef.current = el; }} className={`band prx ${inView || edit ? "is-in" : ""}`} aria-label="Our Work Process">
      <div className="prx-fx" aria-hidden="true">
        <span className="prx-gridbg" />
        <span className="prx-orb prx-orb-a" />
        <span className="prx-orb prx-orb-b" />
        <span className="prx-ghostword">PROCESS</span>
      </div>
      <div className="container position-relative">
        <div className="prx-head">
          <span className="prx-kicker"><span className="prx-kicker-dot" /><T k="prc.kicker" d="Our Work Process" line /></span>
          <h2 className="prx-title">
            {edit ? <T k="prc.title" d="Full Project Lifecycle Delivery" /> : words.map((w, n) => (
              <span key={n}><span className={`prx-word${n >= words.length - 2 ? " prx-word-gold" : ""}`}><span style={{ ["--w" as string]: n }}>{w}</span></span>{n < words.length - 1 ? " " : ""}</span>
            ))}
          </h2>
          <p className="prx-lead"><T k="prc.lead" d="From concept design, 3D/BIM coordination and authority approvals through procurement, installation, testing, commissioning, handover and ongoing maintenance." /></p>
        </div>

        <div className="prx-shell">
          <div className="prx-rail" role="tablist" aria-label="Work process steps">
            <span className="prx-rail-line" aria-hidden="true">
              <span className="prx-rail-fill" style={{ height: `${(active / (processSteps.length - 1)) * 100}%` }} />
            </span>
            {processSteps.map((p, i) => (
              <button
                key={p.title}
                type="button"
                role="tab"
                id={`prx-tab-${i}`}
                aria-selected={active === i}
                aria-controls="prx-panel"
                tabIndex={active === i ? 0 : -1}
                onKeyDown={(e) => onStepKey(e, i)}
                className={`prx-step${active === i ? " is-on" : ""}${i < active ? " is-done" : ""}`}
                style={{ ["--i" as string]: i }}
                onClick={() => { setActive(i); setPaused(true); }}
                onMouseEnter={() => { if (!edit) setActive(i); }}
                onFocus={() => setActive(i)}
              >
                <span className="prx-node">
                  {i < active ? <i className="fa fa-check"></i> : String(i + 1).padStart(2, "0")}
                </span>
                <span className="prx-step-text">
                  <small>Step {String(i + 1).padStart(2, "0")}</small>
                  <strong><T k={`prc.${i}.title`} d={p.title} line /></strong>
                </span>
                <span className="prx-step-arrow"><i className="fa fa-arrow-right"></i></span>
              </button>
            ))}
          </div>

          <div className="prx-panel" key={active} role="tabpanel" id="prx-panel" aria-labelledby={`prx-tab-${active}`} tabIndex={0}>
            <span className="prx-panel-ghost" aria-hidden="true">{String(active + 1).padStart(2, "0")}</span>
            <span className="prx-panel-ring" aria-hidden="true" />
            <span className="prx-panel-icon"><i className={`fa ${processIcons[active] ?? "fa-check"}`}></i></span>
            <span className="prx-panel-step">Step {String(active + 1).padStart(2, "0")} <em>/ {String(processSteps.length).padStart(2, "0")}</em></span>
            <h3 className="prx-panel-title"><T k={`prc.${active}.title`} d={step.title} /></h3>
            <p className="prx-panel-text"><T k={`prc.${active}.text`} d={step.text} /></p>
            <span className="prx-panel-foot">
              <span className="prx-dots" aria-hidden="true">
                {processSteps.map((p, i) => (
                  <span key={p.title} className={active === i ? "is-on" : ""} />
                ))}
              </span>
              <span className="prx-panel-nav">
                <button type="button" aria-label="Previous step" onClick={() => { setActive((active - 1 + processSteps.length) % processSteps.length); setPaused(true); }}>
                  <i className="fa fa-arrow-left"></i>
                </button>
                <button type="button" className="is-gold" aria-label="Next step" onClick={() => { setActive((active + 1) % processSteps.length); setPaused(true); }}>
                  <i className="fa fa-arrow-right"></i>
                </button>
              </span>
            </span>
            <span className="prx-panel-progress" aria-hidden="true">
              <span style={{ width: `${((active + 1) / processSteps.length) * 100}%` }} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const { edit, get } = useEditable();
  const [history, setHistory] = useState<number[]>([0]);
  const [ref, inView] = useInView<HTMLElement>(0.08);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const title = get("faq.title", "Frequently Asked Questions");
  const words = title.split(/\s+/).filter(Boolean);
  const ask = (i: number) => setHistory((h) => [...h, i]);
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [history.length]);
  return (
    <section ref={ref} className={`band fqc ${inView || edit ? "is-in" : ""}`} aria-label="Frequently Asked Questions">
      <div className="fqc-fx" aria-hidden="true">
        <span className="fqc-gridbg" />
        <span className="fqc-orb fqc-orb-a" />
        <span className="fqc-orb fqc-orb-b" />
      </div>
      <div className="container position-relative">
        <div className="fqc-head">
          <span className="fqc-kicker"><span className="fqc-kicker-dot" /><T k="faq.kicker" d="FAQ" line /></span>
          <h2 className="fqc-title">
            {edit ? <T k="faq.title" d="Frequently Asked Questions" /> : words.map((w, n) => (
              <span key={n}><span className={`fqc-word${n >= words.length - 1 ? " fqc-word-gold" : ""}`}><span style={{ ["--w" as string]: n }}>{w}</span></span>{n < words.length - 1 ? " " : ""}</span>
            ))}
          </h2>
          <p className="fqc-lead"><T k="faq.lead" d="Quick answers about our services, experience and how to request a quotation." /></p>
        </div>

        <div className="fqc-chat fqc-chat-single">
          <div className="fqc-chat-head">
            <span className="fqc-avatar"><img src={qmepLogoAsset.url} alt="QMEP" loading="lazy" decoding="async" width={826} height={220} /></span>
            <span className="fqc-chat-who">
              <strong>QMEP</strong>
              <small><span className="fqc-online" /> Ask our team</small>
            </span>
            <span className="fqc-chat-count">{String(faqs.length).padStart(2, "0")} Questions</span>
          </div>

          <div className="fqc-chat-body fqc-chat-scroll" ref={bodyRef} id="faq-answer-panel" aria-live="polite" aria-label="FAQ answers">
            {history.map((qi, n) => (
              <div key={`${qi}-${n}`} className="fqc-exchange">
                <div className="fqc-msg fqc-msg-q">
                  <div className="fqc-bubble fqc-bubble-q"><T k={`faqs.${qi}.q`} d={faqs[qi].q} /></div>
                </div>
                <div className="fqc-typing" aria-hidden="true"><span /><span /><span /></div>
                <div className="fqc-msg fqc-msg-a">
                  <span className="fqc-msg-avatar"><img src={qmepLogoAsset.url} alt="" loading="lazy" decoding="async" width={826} height={220} /></span>
                  <div className="fqc-bubble fqc-bubble-a"><p><T k={`faqs.${qi}.a`} d={faqs[qi].a} /></p></div>
                </div>
              </div>
            ))}
          </div>

          <div className="fqc-suggestions">
            <span className="fqc-suggestions-label"><i className="fa fa-comment-dots"></i> Tap a question</span>
            <div className="fqc-suggestions-list">
              {faqs.map((f, i) => (
                <button key={i} type="button"
                  aria-expanded={history[history.length - 1] === i}
                  aria-controls="faq-answer-panel"
                  className={`fqc-suggest${history[history.length - 1] === i ? " is-last" : ""}`}
                  onClick={() => ask(i)}>
                  <span className="fqc-suggest-num">{String(i + 1).padStart(2, "0")}</span>
                  <span><T k={`faqs.${i}.q`} d={f.q} /></span>
                </button>
              ))}
            </div>
          </div>

          <div className="fqc-chat-foot">
            <a className="fqc-wa" href={company.whatsappHref} target="_blank" rel="noreferrer">
              <i className="fab fa-whatsapp"></i> Still have questions? Chat on WhatsApp
            </a>
            <a className="fqc-call" href={company.phoneHref}>
              <i className="fa fa-phone-alt"></i> {company.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function QuoteForm({ variant = "quote" }: { variant?: "quote" | "amc" }) {
  const isAmc = variant === "amc";
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const attachId = `quote-attachment-${uid}`;
  const privacyId = `quote-privacy-${uid}`;
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    if (v("website")) { setSent(true); return; } // honeypot: bots fill this hidden field
    setBusy(true); setErr("");
    let details = `${isAmc ? "[AMC Enquiry]" : "[Quote Request]"} ${v("details")}`;
    const attachment = f.get("attachment");
    if (attachment instanceof File && attachment.size > 0) {
      const ext = attachment.name.split(".").pop()?.toLowerCase() ?? "";
      if (attachment.size > 10 * 1024 * 1024 || !["pdf", "xls", "xlsx", "csv", "dwg"].includes(ext)) {
        setBusy(false);
        setErr("Attachment must be PDF, Excel, CSV or DWG and 10MB or smaller.");
        return;
      }
      try {
        const { uploadQuoteAttachment } = await import("@/lib/admin.functions");
        const fd = new FormData(); fd.set("file", attachment);
        const { path } = await uploadQuoteAttachment({ data: fd });
        details += `\n\nAttachment (drawings/BOQ): ${path}`;
      } catch (e) {
        setBusy(false);
        setErr(e instanceof Error ? e.message : "Attachment upload failed. Please remove the file or send it on WhatsApp.");
        return;
      }
    }
    const { supabase } = await import("@/integrations/supabase/client");
    const { error } = await supabase.from("quote_requests").insert({
      name: v("name"), company: v("company") || null, phone: v("phone"), email: v("email") || null,
      location: v("location"), service: isAmc ? `AMC Enquiry — ${v("service")}` : v("service"), property_type: v("property_type") || (isAmc ? "AMC / Maintenance" : null), details,
    });
    setBusy(false);
    if (error) setErr("Sorry, we couldn't send your request. Please try again or call us.");
    else setSent(true);
  };
  if (sent)
    return (
      <div className="qt-form qt-thanks text-center h-100 d-flex flex-column justify-content-center">
        <i className="fa fa-check-circle fa-4x text-primary mb-4"></i>
        <h3><T k="form.thanksTitle" d="Thank You!" line /></h3>
        <p className="mb-0"><T k="form.thanksText" d="Thank you for contacting QMEP. Your enquiry has been received. Our team will review your project requirements and contact you regarding the next steps." /></p>
      </div>
    );
  const h = { height: 55 };
  return (
    <form onSubmit={submit} className="qt-form row g-3 mx-0">
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
      <div className="col-12 qt-form-head"><span className="qt-form-tag">{isAmc ? "AMC Enquiry" : <T k="form.tag" d="Request a Quotation" line />}</span><h3 className="mb-1">{isAmc ? "Tell Us About Your Building" : <T k="form.title" d="Tell Us About Your Project" />}</h3><p className="mb-0">{isAmc ? "Share your maintenance requirements and our team will get back to you with a tailored AMC proposal." : <T k="form.note" d="Share your project requirements and our team will get back to you." />}</p></div>
      <div className="col-12 col-sm-6"><input name="name" required maxLength={120} className="form-control" placeholder="Full Name" style={h} aria-label="Full Name" autoComplete="name" /></div>
      <div className="col-12 col-sm-6"><input name="company" maxLength={120} className="form-control" placeholder="Company Name (Optional)" style={h} aria-label="Company Name (Optional)" autoComplete="organization" /></div>
      <div className="col-12 col-sm-6"><input name="phone" required minLength={7} maxLength={40} pattern="[+0-9][0-9\s\-()]{6,}" title="Enter a valid phone number" type="tel" inputMode="tel" className="form-control" placeholder="Phone Number" style={h} aria-label="Phone Number" autoComplete="tel" /></div>
      <div className="col-12 col-sm-6"><input name="email" maxLength={200} type="email" inputMode="email" className="form-control" placeholder="Email Address (Optional)" style={h} aria-label="Email Address (Optional)" autoComplete="email" /></div>
      <div className="col-12 col-sm-6"><input name="location" required maxLength={200} className="form-control" placeholder="Project Location" style={h} aria-label="Project Location" autoComplete="address-level2" /></div>
      <div className="col-12 col-sm-6">
        <select name="service" required className="form-select" style={h} defaultValue="" aria-label={isAmc ? "Maintenance Plan Required" : "Service Required"}>
          <option value="" disabled>{isAmc ? "Maintenance Plan Required" : "Service Required"}</option>
          {isAmc ? (<><option>Annual Maintenance Contracts (AMC)</option><option>Operation &amp; Maintenance (O&amp;M)</option><option>Defects Liability Period (DLP)</option><option>Other Maintenance</option></>) : (<>{services.map((s) => <option key={s.slug}>{s.title}</option>)}<option>Other</option></>)}
        </select>
      </div>
      <div className="col-12">
        <select name="property_type" className="form-select" style={h} defaultValue="" aria-label="Project Type">
          <option value="" disabled>Project Type</option>
          <option>Healthcare Facility</option><option>Residential Development</option><option>Commercial &amp; Retail</option>
          <option>Hospitality &amp; Restaurant Fit-Out</option><option>Cultural Heritage &amp; Renovation</option><option>Industrial &amp; Infrastructure</option><option>Other</option>
        </select>
      </div>
      <div className="col-12"><textarea name="details" required maxLength={3000} className="form-control" rows={5} aria-label={isAmc ? "Maintenance details" : "Project Details"} placeholder={isAmc ? "Building type, systems to maintain, current issues" : "Project Details"}></textarea></div>
      <div className="col-12">
        <label className="form-label small mb-1" htmlFor={attachId}>Drawings / BOQ (optional, PDF, Excel, CSV or DWG, max 10MB)</label>
        <input id={attachId} name="attachment" type="file" className="form-control" accept=".pdf,.xls,.xlsx,.csv,.dwg" aria-describedby={privacyId} />
      </div>
      <div className="col-12"><p id={privacyId} className="qt-privacy mb-0"><i className="fa fa-lock" aria-hidden="true"></i> <T k="form.privacy" d="Your details and any drawings or BOQ you attach are used only to prepare your quotation. Files are stored privately and are never shared publicly." /></p></div>
      {err && <div className="col-12 text-danger" role="alert">{err}</div>}
      <div className="col-12"><button className="btn btn-primary w-100 py-3" type="submit" disabled={busy}>{busy ? "Sending…" : isAmc ? "Request AMC Proposal" : <T k="form.button" d="Request a Quotation" line />}</button></div>
    </form>
  );
}

export function QuoteSection() {
  const { edit } = useEditable();
  const [ref, inView] = useInView<HTMLElement>(0.1);
  return (
    <section ref={ref} className={`band mx qt-section ${inView || edit ? "is-in" : ""}`}>
      <div className="wcx-fx" aria-hidden="true">
        <span className="wcx-gridbg" />
        <span className="wcx-orb wcx-orb-a" />
        <span className="wcx-orb wcx-orb-b" />
      </div>
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-5">
            <Kicker k="qt.kicker" d="Let's Build Something Exceptional" />
            <SplitTitle k="qt.title" d="Looking for a Reliable MEP Contractor?" className="display-5 mb-4" />
            <p className="mx-lead mb-4 mx-rv" style={{ ["--d" as string]: "400ms" }}><T k="qt.lead" d="Partner with QMEP Electromechanical and Interior Works LLC for engineered, cost-effective and quality-driven MEP and interior fit-out solutions delivered on time across the UAE." /></p>
            <div className="row g-3">
              {[
                { icon: "fa-phone-alt", k: "qt.l1", label: "Dubai Office", value: company.phone, href: company.phoneHref },
                { icon: "fa-whatsapp", brand: true, k: "qt.l2", label: "Mobile / WhatsApp", value: company.mobile, href: company.whatsappHref },
                { icon: "fa-envelope-open", k: "qt.l3", label: "Mail Us Now", value: company.email, href: `mailto:${company.email}` },
              ].map((l, n) => (
                <div key={l.k} className="col-12 mx-rv" style={{ ["--d" as string]: `${500 + n * 110}ms` }}>
                  <ContactLine bare icon={l.icon} brand={l.brand} k={l.k} label={l.label} value={l.value} href={l.href} />
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-7 mx-rv" style={{ ["--d" as string]: "250ms" }}><QuoteForm /></div>
        </div>
      </div>
    </section>
  );
}

/** One contact row (icon, label, value). `bare` skips the column wrapper when the caller provides its own. */
export function ContactLine({ icon, label, value, href, brand, k, bare }: { icon: string; label: string; value: string; href?: string | undefined; brand?: boolean | undefined; k?: string; bare?: boolean }) {
  const line = (
    <a className="qt-line" href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel={href ? "noreferrer" : undefined}>
      <span className="qt-line-icon"><i className={`${brand ? "fab" : "fa"} ${icon}`}></i></span>
      <span className="qt-line-text"><small><T k={k && `${k}.label`} d={label} line /></small><strong>{value}</strong></span>
      <span className="qt-line-arrow" aria-hidden="true"><i className="fa fa-arrow-right"></i></span>
    </a>
  );
  return bare ? line : <div className="col-12">{line}</div>;
}

export function CtaBanner({ title, text, button, k, kicker = "Let's Build Something Exceptional" }: { title: string; text: string; button: string; k?: string | undefined; kicker?: string }) {
  const { edit } = useEditable();
  const [ref, inView] = useInView<HTMLElement>(0.15);
  return (
    <section ref={ref} className={`band mx mx-dark ctax ${inView || edit ? "is-in" : ""}`}>
      <div className="container">
        <div className="cta-box mx-rv">
          <span className="cta-grid" aria-hidden="true" />
          <span className="cta-shine" aria-hidden="true" />
          <span className="cta-rings" aria-hidden="true"><span /><span /><span /></span>
          <div className="row g-4 align-items-center position-relative">
            <div className="col-lg-7 text-center text-lg-start">
              <Kicker k={k && `${k}.kicker`} d={kicker} />
              <SplitTitle k={k && `${k}.title`} d={title} className="display-6 cta-title" />
              <p className="cta-text mx-rv" style={{ ["--d" as string]: "450ms" }}><T k={k && `${k}.text`} d={text} /></p>
            </div>
            <div className="col-lg-5">
              <div className="cta-actions mx-rv" style={{ ["--d" as string]: "550ms" }}>
                <Link to="/contact" className="cta-btn cta-btn-main">
                  <span><T k={k && `${k}.button`} d={button} line /></span>
                  <span className="cta-btn-ico" aria-hidden="true"><i className="fa fa-arrow-right"></i></span>
                </Link>
                <a href={company.whatsappHref} target="_blank" rel="noreferrer" className="cta-btn cta-btn-wa">
                  <span><T k={k && `${k}.wa`} d="Chat on WhatsApp" line /></span>
                  <span className="cta-btn-ico" aria-hidden="true"><i className="fab fa-whatsapp"></i></span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
