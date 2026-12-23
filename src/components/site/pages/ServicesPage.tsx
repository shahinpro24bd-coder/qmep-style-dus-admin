import { Link } from "@tanstack/react-router";
import hero2Asset from "@/assets/hero-2.webp.asset.json";
import { lifecycle, services } from "@/lib/site";
import { PageHeader, SectionTitle } from "@/components/site/Layout";
import { CtaBanner, Process, ServicesGrid } from "@/components/site/Sections";
import { Reveal, Words, dl } from "@/components/site/Reveal";
import { T, Img } from "@/lib/editable";

export function ServicesPage() {
  return (
    <>
      <PageHeader k="services" title="Services" crumb="Services" image={hero2Asset.url} />
      <section className="svp-intro">
        <div className="container">
          <Reveal as="div" className="svp-intro-grid">
            <div>
              <span className="svp-kicker rx-up" style={dl(0)}><T k="services.intro.kicker" d="Integrated Engineering, MEP & Interior Fit-Out" line /></span>
              <h2 className="svp-h"><Words k="services.intro.title" d="One Partner From Concept to Maintenance" /></h2>
            </div>
            <p className="svp-lead rx-up" style={dl(250)}><T k="services.intro.text" d="QMEP Electromechanical and Interior Works LLC provides integrated engineering, MEP and interior fit-out solutions, delivering comprehensive services from initial concept development and design to procurement, construction, testing, commissioning and maintenance. Our multidisciplinary capabilities enable us to deliver efficient, reliable and high-quality solutions tailored to residential, commercial, hospitality and industrial developments." /></p>
          </Reveal>
          <div className="svp-pills">
            {services.map((s, n) => (
              <a key={s.slug} href={`#${s.slug}`} className="svp-pill"><i className={`fa ${s.icon}`}></i><span>0{n + 1}</span><T k={`services.${n}.title`} d={s.title} line /></a>
            ))}
          </div>
        </div>
      </section>
      <ServicesGrid />
      <div className="band py-5 svd-section">
        <span className="ab-gridbg" aria-hidden="true" />
        <div className="container position-relative">
          <Reveal as="div"><SectionTitle k="services.details" kicker="Service Details" title="MEP, Fire Safety, ELV & Interior Fit-Out" /></Reveal>
          {services.map((s, n) => {
            const flip = n % 2 === 1;
            return (
              <Reveal as="div" key={s.slug} id={s.slug} className="row g-5 align-items-center mb-5 svd-row">
                <div className={`col-lg-5 ${flip ? "order-lg-2" : ""}`}>
                  <div className={`svd-media ${flip ? "rx-clip-r" : "rx-clip"}`} style={dl(0)}>
                    <Img k={`services.${n}.image`} d={s.image} className="svd-img" alt={s.title} loading="eager" fetchPriority="low" width={600} height={900} />
                    <span className="svd-badge rx-pop" style={dl(650)}><i className={`fa ${s.icon}`}></i></span>
                  </div>
                </div>
                <div className="col-lg-7">
                  <h4 className="section-title rx-left" style={dl(150)}>0{n + 1}</h4>
                  <h2 className="display-6 mb-3"><Words k={`services.${n}.title`} d={s.title} /></h2>
                  <p className="mb-4 rx-up" style={dl(350)}><T k={`services.${n}.summary`} d={s.summary} /></p>
                  <div className="row">
                    {s.items.map((it, j) => (
                      <div key={j} className="col-sm-6 rx-left" style={dl(450 + j * 70)}><p className="svd-item"><i className="fa fa-check text-primary me-3"></i><T k={`services.${n}.items.${j}`} d={it} /></p></div>
                    ))}
                  </div>
                  <div className="d-flex flex-wrap gap-2 mt-2 rx-up" style={dl(500 + s.items.length * 70)}>
                    <Link to="/services/$slug" params={{ slug: s.slug }} className="btn btn-primary py-3 px-5 rx-btn"><T k="services.detailsBtn" d="View Service Details" line /><i className="fa fa-arrow-right ms-2"></i></Link>
                    <Link to="/contact" className="btn btn-outline-primary py-3 px-4 rx-btn"><T k={`services.${n}.cta`} d={s.cta} line /></Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
      <section className="svp-life">
        <div className="container">
          <Reveal as="div"><SectionTitle k="services.life" kicker="MEP Capabilities" title="Covering the Entire Project Lifecycle" /></Reveal>
          <p className="svp-life-lead"><T k="services.life.lead" d="Comprehensive MEP engineering and contracting — design, engineering, procurement, supply, installation, testing, commissioning and maintenance — delivering technically compliant, energy-efficient and reliable building systems in line with project specifications and authority requirements." /></p>
          <ol className="svp-steps">
            {lifecycle.map((c, i) => (
              <li key={c.title} className="svp-step">
                <span className="svp-step-ic"><i className={`fa ${c.icon}`}></i></span>
                <div className="svp-step-body">
                  <span className="svp-step-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3><T k={`services.life.${i}.title`} d={c.title} line /></h3>
                  <p><T k={`services.life.${i}.text`} d={c.text} /></p>
                </div>
              </li>
            ))}
          </ol>
          <div className="svp-commit">
            <i className="fa fa-handshake"></i>
            <p><strong><T k="services.commit.label" d="Our Commitment:" line /></strong> <T k="services.commit.text" d="Delivering integrated engineering and interior solutions through quality workmanship, technical excellence, efficient project execution and a commitment to client satisfaction." /></p>
          </div>
        </div>
      </section>
      <Process />
      <CtaBanner k="services.cta" title="Delivering Integrated Engineering & Interior Solutions" text="From concept design and BIM coordination to installation, testing, commissioning, handover and maintenance across the UAE." button="Request a Quotation" />
    </>
  );
}
