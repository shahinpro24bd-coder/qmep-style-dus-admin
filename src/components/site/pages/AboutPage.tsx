import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import hero1Asset from "@/assets/hero-1.webp.asset.json";
import about1Asset from "@/assets/about-1.webp.asset.json";
import heritageAsset from "@/assets/project-heritage-village.webp.asset.json";
import plantAsset from "@/assets/about-plant.webp.asset.json";
import qmepLogo from "@/assets/qmep-logo.png.asset.json";
import hvacImgAsset from "@/assets/service-hvac.webp.asset.json";
import elecImgAsset from "@/assets/service-electrical.webp.asset.json";
import plumbImgAsset from "@/assets/service-plumbing.webp.asset.json";
import { PageHeader } from "@/components/site/Layout";
import { processSteps, services } from "@/lib/site";
import { Qi } from "@/components/site/Icons";
import { Reveal, Words, dl } from "@/components/site/Reveal";
import { T, Img, useEditable } from "@/lib/editable";

const hero1 = hero1Asset.url;
const about1 = about1Asset.url;

const pillars = [
  { letter: "M", word: "Mechanical", img: hvacImgAsset.url, text: "Heating, ventilation and air conditioning systems, including chilled water systems, ventilation and air distribution networks, smoke management, and hot water and boiler systems.", items: ["HVAC & Chilled Water", "Smoke Management", "Hot Water & Boilers"] },
  { letter: "E", word: "Electrical", img: elecImgAsset.url, text: "Power distribution, lighting, emergency lighting, small power, earthing, lightning protection and associated electrical infrastructure.", items: ["Power & Lighting", "Emergency Lighting", "Earthing & Lightning Protection"] },
  { letter: "P", word: "Plumbing", img: plumbImgAsset.url, text: "Domestic water supply, sanitary plumbing, soil and waste drainage, stormwater drainage and associated pumping systems.", items: ["Water Supply", "Soil, Waste & Stormwater Drainage", "Pumping Systems"] },
];

const approachIcons = ["fa-drafting-compass", "fa-boxes", "fa-tools", "fa-clipboard-check", "fa-shield-alt"];

const sectors = ["Healthcare", "Cultural Heritage", "Residential Developments", "Commercial & Retail", "Hospitality & Restaurants", "Industrial Developments", "Design & Build Fit-Out", "DLP, O&M & AMC"];

const valuesData = [
  { icon: "quality" as const, title: "Quality Excellence", text: "Maintaining high standards of workmanship, technical compliance and quality assurance throughout every stage of project delivery." },
  { icon: "speed" as const, title: "Speed and Efficiency", text: "Optimizing resources, streamlining processes and adopting effective execution strategies to achieve timely project completion." },
  { icon: "partnership" as const, title: "Client Satisfaction", text: "Understanding client requirements and delivering tailored engineering solutions that provide lasting value and after-sales support." },
  { icon: "engineering" as const, title: "Technical Excellence", text: "Developing our people, strengthening engineering capabilities and embracing modern technologies and best industry practices." },
  { icon: "safety" as const, title: "Health, Safety and Environment", text: "Promoting a safe working environment, zero-harm HSE practices and responsible construction practices across all sites." },
  { icon: "growth" as const, title: "Continuous Improvement", text: "Building a culture of accountability, teamwork, innovation and operational excellence." },
];

const SLOGAN = "Where Quality Meets Speed";

const policies = [
  {
    title: "Quality Policy Statement",
    icon: "quality" as const,
    motto: "Together, we are committed to Quality in everything we do.",
    summary: "Delivering high quality MEP solutions that meet and exceed client expectations, preventing defects and driving continual improvement.",
    intro: "At QMEP Electromechanical Works LLC, we are committed to delivering high quality MEP solutions that meet and exceed our clients' expectations, in accordance with applicable standards, codes and regulations. Quality is at the heart of our business and is an integral part of our culture, strategy and every activity we undertake.",
    points: [
      "Provide quality services in Mechanical, Electrical, Plumbing and Fire Fighting works through skilled and competent people, advanced technology and effective processes.",
      "Meet client requirements and applicable statutory and regulatory obligations, including UAE standards, project specifications and contractual commitments.",
      "Continuously improve our Quality Management System and enhance our performance through regular review, audits and feedback.",
      "Prevent defects, reduce rework and minimize risks by implementing proactive quality control measures at all stages of our work.",
      "Foster a culture of quality by engaging and empowering our employees, contractors and stakeholders.",
      "Ensure that quality objectives are set, communicated and reviewed periodically to drive continual improvement.",
    ],
    closing: "We believe that quality is everyone's responsibility. By working together with a commitment to excellence, we aim to build long-term relationships with our clients and contribute to the success and growth of our business while upholding the highest standards of quality.",
  },
  {
    title: "HSE Policy",
    icon: "safety" as const,
    motto: "Together, we are committed to a Safe, Healthy and Sustainable Environment.",
    summary: "Proactive risk management, UAE HSE compliance, proper training and supervision to achieve zero harm across every project site.",
    intro: "At QMEP Electromechanical Works LLC, we are committed to providing a safe, healthy and sustainable working environment for our employees, contractors, visitors and the community, while minimizing our environmental impact through responsible and efficient use of resources.",
    points: [
      "Prevent injury, ill health and environmental harm by identifying and managing risks proactively in all our activities.",
      "Comply with applicable legal and other requirements related to Health, Safety and Environment (HSE), including UAE regulations and project specifications.",
      "Provide a safe working environment, promote health and wellbeing, and ensure appropriate training, supervision and resources for all.",
      "Minimize our environmental footprint by preventing pollution, reducing waste, conserving energy and protecting natural resources.",
      "Encourage all employees and stakeholders to actively participate in our HSE objectives through awareness, communication and continuous improvement.",
      "Integrate HSE considerations into our business processes, planning and decision-making.",
      "Continually improve our HSE Management System to enhance performance and achieve our goals of zero harm and a sustainable future.",
    ],
    closing: "We believe that the health and safety of our people and the protection of our environment are our shared responsibility. By working together and following this policy, we will continue to uphold the highest standards of HSE in everything we do.",
  },
  {
    title: "Sustainability Policy",
    icon: "sustainability" as const,
    motto: "Together, we are committed to a Sustainable Future.",
    summary: "Minimizing environmental footprint through energy-efficient technologies, responsible waste management, resource conservation and ethical governance.",
    intro: "At QMEP Electromechanical Works LLC, we are committed to conducting our business in a responsible and sustainable manner, balancing economic growth with environmental care, social responsibility and good governance, for the benefit of current and future generations.",
    points: [
      "Minimize our environmental footprint by reducing energy consumption, managing waste responsibly, conserving natural resources and preventing pollution.",
      "Promote sustainable practices across our operations and projects, including the use of energy-efficient technologies, recycling and responsible sourcing.",
      "Ensure the health, safety and well-being of our employees, contractors and communities, while supporting social development and diversity.",
      "Comply with applicable legal and other requirements related to sustainability, environmental protection and corporate social responsibility.",
      "Engage our stakeholders — clients, suppliers and community — to promote sustainable solutions and create long-term value together.",
      "Continuously improve our Sustainability Management System by setting measurable objectives, monitoring performance and reducing our environmental impact.",
      "Foster a culture of sustainability through awareness, training and active participation at all levels of our organization.",
    ],
    closing: "We believe that sustainability is a shared responsibility. By integrating sustainable practices into our business strategy and daily operations, we will contribute to a greener environment, support healthier communities and build a more sustainable future.",
  },
];

// Company snapshot shown in place of registration details (those are confidential and stay off the site).
const glance = [
  { value: "2007", label: "Established in Dubai", icon: "fa-flag" },
  { value: "~20", label: "Years of industry experience", icon: "fa-history" },
  { value: String(services.length), label: "Integrated service disciplines", icon: "fa-layer-group" },
  { value: String(processSteps.length), label: "Lifecycle stages, design to maintenance", icon: "fa-sync-alt" },
];

export function AboutPage() {
  const c = useEditable();
  const [openPolicy, setOpenPolicy] = useState<number | null>(null);
  const policyDoc = openPolicy === null ? null : policies[openPolicy] ?? null;
  const commitRaw = c.get("about.commit.image", heritageAsset.url);
  const commitImg = commitRaw && !commitRaw.startsWith("/assets/") ? commitRaw : heritageAsset.url;
  return (
    <>
      <PageHeader k="about" title="About Us" crumb="About" image={hero1} />
      <Reveal as="div" className="band py-5 ab-section">
        <div className="ab-gridbg" aria-hidden="true" />
        <div className="container position-relative">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div className="ab-media">
                <span className="ab-frame rx-zoom" style={dl(350)} aria-hidden="true" />
                <span className="why-tick why-tick-tl rx-pop" style={dl(600)} aria-hidden="true" />
                <span className="why-tick why-tick-tr rx-pop" style={dl(700)} aria-hidden="true" />
                <Img k="about.img1" d={about1} className="ab-img-main rx-clip" style={dl(0)} alt="MEP engineer on a Dubai project" />
                <span className="ab-vert ab-vert-rx" aria-hidden="true">QMEP · Dubai · UAE</span>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="why-kicker rx-left" style={dl(100)}><span><T k="about.kicker" d="About QMEP" line /></span></div>
              <h2 className="display-5 mb-3"><Words k="about.title" d="Speed and Quality Are Our Core Strengths." /></h2>
              <p className="ab-lead mb-4 rx-up" style={dl(450)}><T k="about.lead" d="QMEP Electromechanical Works LLC is a professional electromechanical contracting company in the United Arab Emirates, with nearly 20 years of industry experience in delivering comprehensive Mechanical, Electrical and Plumbing (MEP) solutions for construction and development projects." /></p>
              <p className="ab-text mb-3 rx-up" style={dl(550)}><T k="about.p1" d="Established in 2007, QMEP has developed its capabilities in providing integrated, turnkey MEP services, covering the entire project lifecycle – from concept design, engineering and technical coordination through procurement, installation, testing, commissioning, handover and maintenance." /></p>
              <p className="ab-text mb-3 rx-up" style={dl(650)}><T k="about.p2" d="Our strength lies in our experienced engineering team, skilled workforce and dedicated professionals who combine technical expertise with practical construction knowledge to deliver engineered, cost-effective and quality-driven solutions. We focus on understanding our clients' requirements and translating them into efficient, reliable and sustainable building services." /></p>
              <p className="ab-text mb-3 rx-up" style={dl(720)}><strong><T k="about.p3b" d="At QMEP, Speed and Quality are our core strengths." line /></strong> <T k="about.p3" d="We recognize the importance of timely project delivery without compromising workmanship, technical compliance or performance. Through efficient planning, responsive project management and a proactive approach to execution, we strive to deliver quality solutions within agreed project timelines and budgets." /></p>
              <p className="ab-text mb-4 rx-up" style={dl(790)}><T k="about.p4" d="Our commitment extends beyond project completion. We aim to establish lasting client relationships through professional service, accountability, continuous improvement and dependable after-sales support." /></p>
              <Link className="btn btn-primary py-3 px-5 rx-up rx-btn" style={dl(860)} to="/contact"><T k="about.btn" d="Talk to Our Team" line /></Link>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="abx-marquee" aria-hidden="true">
        <div className="abx-marquee-track">
          {[...services, ...services].map((sv, i) => (
            <span key={i}><i className={`fa ${sv.icon}`}></i>{sv.title}</span>
          ))}
        </div>
      </div>

      <Reveal className="abx-mv">
        <div className="container">
          <div className="abx-mv-grid">
            <div className="abx-mv-card abx-mv-card--dark rx-left" style={dl(0)}>
              <span className="abx-mv-word" aria-hidden="true">Mission</span>
              <span className="abx-mv-qi rx-pop" style={dl(500)}><Qi name="mission" tone="gold" /></span>
              <span className="ind-kicker"><T k="about.mission.kicker" d="What drives us" line /></span>
              <h2><T k="about.mission.title" d="Our Mission" line /></h2>
              <p><T k="about.mission.text" d="To deliver comprehensive, technically sound and cost-effective MEP solutions through engineering expertise, efficient execution and an unwavering commitment to Safety and Quality." /></p>
            </div>
            <div className="abx-mv-img rx-zoom" style={dl(200)}>
              <Img k="about.mv.image" d={plantAsset.url} alt="Rooftop chilled water plant overlooking the Dubai skyline" />
              <span className="abx-mv-tag"><T k="about.mv.tag" d="Est. 2007 · Dubai, UAE" line /></span>
            </div>
            <div className="abx-mv-card rx-right" style={dl(400)}>
              <span className="abx-mv-word" aria-hidden="true">Vision</span>
              <span className="abx-mv-qi rx-pop" style={dl(900)}><Qi name="vision" /></span>
              <span className="ind-kicker"><T k="about.vision.kicker" d="Where we're going" line /></span>
              <h2><T k="about.vision.title" d="Our Vision" line /></h2>
              <p><T k="about.vision.text" d="To be the MEP Contractor of Choice, recognized across the UAE and the Gulf region for engineering excellence, quality workmanship, reliable project delivery and lasting client relationships." /></p>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className="abx-pillars">
        <div className="container">
          <div className="abx-head">
            <span className="ind-kicker rx-left" style={dl(0)}><T k="about.pillars.kicker" d="What We Do" line /></span>
            <h2 className="sd-title text-white rx-rise" style={dl(150)}><T k="about.pillars.title" d="Three Disciplines." line /> <em><T k="about.pillars.em" d="One Team." line /></em></h2>
          </div>
          <div className="abx-pillar-grid">
            {pillars.map((pl, i) => (
              <div key={pl.letter} className="abx-pillar rx-up" style={dl(300 + i * 160)}>
                <Img k={`about.pillar.${i}.img`} d={pl.img} alt={pl.word} />
                <span className="abx-pillar-shade" aria-hidden="true" />
                <span className="abx-pillar-letter rx-pop" style={dl(650 + i * 160)}>{pl.letter}</span>
                <div className="abx-pillar-body">
                  <h3><T k={`about.pillar.${i}.word`} d={pl.word} line /></h3>
                  <p><T k={`about.pillar.${i}.text`} d={pl.text} /></p>
                  <div className="abx-pillar-tags">{pl.items.map((t, j) => <span key={t}><T k={`about.pillar.${i}.tag.${j}`} d={t} line /></span>)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="cvu">
        <div className="container">
          <div className="cvu-head">
            <span className="cvu-kicker"><span className="cvu-kicker-dot" /><T k="about.values.kicker" d="Core Values" line /></span>
            <h2 className="cvu-title"><Words k="about.values.title" d="What Guides Every Project" /></h2>
            <p className="cvu-lead"><T k="about.values.lead" d="Six core commitments shape how we engineer, execute and support every client across the UAE." /></p>
          </div>
          <CoreValuesWheel values={valuesData} />
        </div>
      </Reveal>

      <Reveal className="abx-approach">
        <div className="container">
          <div className="abx-head text-center mx-auto">
            <span className="ind-kicker rx-up" style={dl(0)}><T k="about.approach.kicker" d="Our Approach" line /></span>
            <h2 className="sd-title"><Words k="about.approach.title" d="End-to-End Project Lifecycle" /></h2>
          </div>
          <div className="abx-path">
            {processSteps.map((a, i) => (
              <div key={a.title} className="abx-step rx-up" style={dl(400 + i * 180)}>
                <span className="abx-step-dot rx-pop" style={dl(500 + i * 180)}><i className={`fa ${approachIcons[i] ?? "fa-check"}`}></i></span>
                <span className="abx-step-num">Step {String(i + 1).padStart(2, "0")}</span>
                <h3><T k={`about.step.${i}.title`} d={a.title} line /></h3>
                <p className="mb-0"><T k={`about.step.${i}.text`} d={a.text} /></p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="band py-5 bg-light abx-policies">
        <div className="container">
          <div className="abx-head text-center mx-auto">
            <span className="ind-kicker rx-up" style={dl(0)}><T k="about.pol.kicker" d="Governance" line /></span>
            <h2 className="sd-title"><Words k="about.pol.title" d="Our Policies & Commitments" /></h2>
          </div>
          <div className="row g-4 mb-5">
            {policies.map((pol, i) => (
              <div key={pol.title} className="col-lg-4 rx-up" style={dl(200 + i * 120)}>
                <article className="abx-pol-card h-100">
                  <div className="abx-pol-head">
                    <img src={qmepLogo.url} alt="QMEP" className="abx-pol-logo" />
                    <span className="abx-pol-slogan">{SLOGAN}</span>
                  </div>
                  <div className="abx-pol-body">
                    <Qi name={pol.icon} className="abx-pol-qi" />
                    <h3><T k={`about.pol.${i}.title`} d={pol.title} line /></h3>
                    <p className="abx-pol-motto">“{pol.motto}”</p>
                    <p className="mb-3">{pol.summary}</p>
                    <button type="button" className="abx-pol-btn" onClick={() => setOpenPolicy(i)}>
                      Read Full Policy <i className="fa fa-arrow-right ms-2"></i>
                    </button>
                  </div>
                </article>
              </div>
            ))}
          </div>
          <div className="abx-glance rx-up" style={dl(450)}>
            <div className="abx-glance-head">
              <span className="ind-kicker"><T k="about.glance.kicker" d="QMEP at a Glance" line /></span>
              <h3><T k="about.glance.title" d="Built on experience. Driven by speed and quality." line /></h3>
            </div>
            <div className="abx-glance-grid">
              {glance.map((g, i) => (
                <div key={g.label} className="abx-glance-item">
                  <i className={`fa ${g.icon}`} aria-hidden="true"></i>
                  <strong><T k={`about.glance.${i}.value`} d={g.value} line /></strong>
                  <span><T k={`about.glance.${i}.label`} d={g.label} line /></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className="abx-clients">
        <div className="container">
          <div className="abx-clients-box rx-up" style={dl(0)}>
            <div>
              <span className="ind-kicker rx-left" style={dl(150)}><T k="about.clients.kicker" d="Sectors We Serve" line /></span>
              <h2 className="sd-title mb-0"><Words k="about.clients.title" d="Integrated MEP & interior solutions across every sector" /></h2>
            </div>
            <div className="abx-chips">
              {sectors.map((cl, i) => <span key={cl} className="rx-pop" style={dl(400 + i * 70)}><i className="fa fa-check"></i><T k={`about.client.${i}`} d={cl} line /></span>)}
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className={`abx-commit ${c.edit ? "cms-img" : ""}`} style={{ backgroundImage: `url(${commitImg})` }}
        onClick={c.edit ? (e) => { if (e.target === e.currentTarget) c.pick("about.commit.image"); } : undefined}>
        <div className="container">
          <div className="abx-commit-inner">
            <i className="fa fa-quote-left abx-quote rx-pop" style={dl(0)}></i>
            <span className="ind-kicker rx-up" style={dl(150)}><T k="about.commit.kicker" d="Our Commitment" line /></span>
            <p className="abx-commit-text rx-rise" style={dl(300)}><T k="about.commit.text" d="Delivering integrated engineering and interior solutions through quality workmanship, technical excellence, efficient project execution and a commitment to client satisfaction." /></p>
            <div className="d-flex flex-wrap gap-2 justify-content-center rx-up" style={dl(550)}>
              <Link className="btn btn-primary py-3 px-5" to="/contact"><T k="about.commit.btn1" d="Talk to Our Team" line /></Link>
              <Link className="btn ft-ghost py-3 px-5" to="/services"><T k="about.commit.btn2" d="Explore Services" line /></Link>
            </div>
          </div>
        </div>
      </Reveal>

      {policyDoc && (
        <div className="pj-modal-backdrop" role="dialog" aria-modal="true" aria-label={policyDoc.title} onClick={() => setOpenPolicy(null)}>
          <div className="abx-doc-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="pj-modal-close" aria-label="Close policy" onClick={() => setOpenPolicy(null)}>
              <i className="fa fa-times"></i>
            </button>
            <div className="abx-doc">
              <div className="abx-doc-head">
                <img src={qmepLogo.url} alt="QMEP" />
                <span>{SLOGAN}</span>
              </div>
              <p className="abx-doc-company">QMEP Electromechanical Works LLC</p>
              <h4 className="abx-doc-title">{policyDoc.title}</h4>
              <p>{policyDoc.intro}</p>
              <p className="abx-doc-sub">To achieve this, we are committed to:</p>
              <ul>
                {policyDoc.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <p>{policyDoc.closing}</p>
              <p className="abx-doc-motto">{policyDoc.motto}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function CoreValuesWheel({ values }: { values: typeof valuesData }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % values.length), 3600);
    return () => clearInterval(id);
  }, [paused, values.length]);
  const v = values[active];
  return (
    <div className="cvu-wrap">
      <div className="cvu-wheel" role="tablist" aria-label="Core values">
        <span className="cvu-ring" aria-hidden="true" />
        <span className="cvu-ring cvu-ring-in" aria-hidden="true" />
        <span className="cvu-hub" aria-hidden="true">
          <img src={qmepLogo.url} alt="" />
        </span>
        {values.map((item, i) => (
          <button
            key={item.title}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`cvu-node cvu-pos-${i}${i === active ? " is-active" : ""}`}
            onClick={() => { setActive(i); setPaused(true); }}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <span className="cvu-node-icon"><Qi name={item.icon} /></span>
            <span className="cvu-node-label"><T k={`about.value.${i}.title`} d={item.title} line /></span>
          </button>
        ))}
      </div>
      <div className="cvu-detail" key={active}>
        <span className="cvu-detail-num">{String(active + 1).padStart(2, "0")} / 06</span>
        <h3><T k={`about.value.${active}.title`} d={v.title} line /></h3>
        <p><T k={`about.value.${active}.text`} d={v.text} /></p>
        <span className="cvu-dots" aria-hidden="true">
          {values.map((item, i) => <span key={item.title} className={i === active ? "is-on" : ""} />)}
        </span>
      </div>
    </div>
  );
}
