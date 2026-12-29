import { Link } from "@tanstack/react-router";
import aboutImgAsset from "@/assets/about-plant.webp.asset.json";
import { PageHeader, SectionTitle } from "@/components/site/Layout";
import { CtaBanner } from "@/components/site/Sections";
import { Reveal, dl } from "@/components/site/Reveal";
import { T } from "@/lib/editable";

const milestones = [
  { year: "2007", title: "Established in Dubai", text: "QMEP Electromechanical and Interior Works LLC was established in Dubai, UAE, delivering mechanical, electrical and plumbing solutions for construction and development projects." },
  { year: "Turnkey", title: "Design to Handover", text: "Integrated delivery across concept design, engineering and technical coordination, procurement, installation, testing, commissioning and handover." },
  { year: "6 Services", title: "One Integrated Team", text: "HVAC & mechanical, electrical, plumbing & drainage, fire & life safety, ELV/security/BMS, and interior design & fit-out under one team." },
  { year: "Sectors", title: "Healthcare to Hospitality", text: "Selected project experience across healthcare, cultural heritage, residential developments, commercial & retail, hospitality & restaurants and industrial developments in Dubai and Abu Dhabi." },
  { year: "Aftercare", title: "DLP, O&M & AMC", text: "Commitment continues after handover with Defects Liability Period support, preventive and corrective Operation & Maintenance, and tailored Annual Maintenance Contracts." },
];

export function JourneyPage() {
  return (
    <>
      <PageHeader k="journey" title="Our Journey Since 2007" crumb="Our Journey" image={aboutImgAsset.url} />
      <Reveal as="div" className="band py-5">
        <div className="container">
          <SectionTitle k="journey.intro" kicker="Since 2007 · Dubai, UAE" title="Built on Experience. Driven by Speed and Quality." />
          <p className="text-center mx-auto mb-5" style={{ maxWidth: 820 }}>
            <T k="journey.intro.text" d="For nearly 20 years, QMEP has delivered integrated, turnkey MEP and interior fit-out solutions across the UAE — where quality meets speed." />
          </p>
          <div className="row g-4">
            {milestones.map((m, i) => (
              <div key={m.title} className="col-md-6 col-lg-4">
                <div className="fact-item text-center bg-light h-100 p-4 rx-up" style={dl(200 + i * 100)}>
                  <div className="text-primary fw-bold mb-2">{m.year}</div>
                  <h3 className="mb-2"><T d={m.title} /></h3>
                  <p className="mb-0"><T d={m.text} /></p>
                </div>
              </div>
            ))}
            <div className="col-md-6 col-lg-4">
              <div className="fact-item text-center bg-light h-100 p-4 rx-up" style={dl(700)}>
                <div className="text-primary fw-bold mb-2">Next</div>
                <h3 className="mb-2"><T d="Your Project" /></h3>
                <p><T d="Discuss your MEP, fit-out or AMC requirements with our Dubai team." /></p>
                <Link to="/contact" className="btn btn-primary px-4 py-2">Get a Quote</Link>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
      <CtaBanner k="journey.cta" title="Looking for a Reliable MEP Contractor?" text="Partner with QMEP Electromechanical and Interior Works LLC for engineered, cost-effective and quality-driven MEP and interior fit-out solutions delivered on time across the UAE." button="Discuss Your Project" />
    </>
  );
}
