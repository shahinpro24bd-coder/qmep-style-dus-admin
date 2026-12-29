import { Link } from "@tanstack/react-router";
import { selectedProjects } from "@/lib/projects";
import { PageHeader } from "@/components/site/Layout";
import { CtaBanner } from "@/components/site/Sections";
import { Reveal, dl } from "@/components/site/Reveal";
import { T } from "@/lib/editable";

/** One page per selected project, built only from the real project data in
 * src/lib/projects.ts. Client/consultant names, size and completion year are
 * not in the repo (client names are confidential), so they are not shown. */
export function ProjectDetailPage({ slug }: { slug: string }) {
  const p = selectedProjects.find((x) => x.id === slug)!;
  const others = selectedProjects.filter((x) => x.id !== p.id);
  return (
    <>
      <PageHeader title={p.shortTitle} crumb="Project" image={p.image} />
      <Reveal as="div" className="band py-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <span className="svx-kicker"><span className="svx-kicker-dot" />Case Study · {p.sector} · {p.location}</span>
              <h2 className="display-5 mb-3">{p.title}</h2>
              <p className="lead"><T k={`projects.${p.id}.overview`} d={p.overview} /></p>
              <h3 className="mt-4">Scope of Works</h3>
              <ul className="list-unstyled">
                {p.scope.map((item, j) => (
                  <li key={item} className="mb-2"><i className="fa fa-check text-primary me-2"></i><T k={`projects.${p.id}.scope.${j}`} d={item} line /></li>
                ))}
              </ul>
              <div className="d-flex flex-wrap gap-2 mt-4">
                <Link to="/contact" className="btn btn-primary px-4 py-2">Request Similar Project Quote</Link>
                <Link to="/projects" className="btn btn-outline-secondary px-4 py-2">All Projects</Link>
              </div>
            </div>
            <div className="col-lg-5">
              <img src={p.image} alt={p.title} className="img-fluid rounded shadow-sm mb-3" width={1000} height={625} decoding="async" />
              {p.galleryImage && <img src={p.galleryImage} alt={`${p.title} — site execution`} className="img-fluid rounded shadow-sm mb-3" width={1000} height={625} loading="lazy" decoding="async" />}
              <dl className="pjm-facts">
                <div><dt>Sector</dt><dd>{p.sector}</dd></div>
                <div><dt>Location</dt><dd>{p.location}</dd></div>
                {p.projectType && <div><dt>Project Type</dt><dd>{p.projectType}</dd></div>}
                <div><dt>Scope Items Delivered</dt><dd>{p.scope.length} scope items</dd></div>
                <div><dt>MEP / Fit-Out Contractor</dt><dd>{p.contractor}</dd></div>
              </dl>
            </div>
          </div>
          <h3 className="mt-5 mb-3">More Selected Projects</h3>
          <div className="d-flex flex-wrap gap-2">
            {others.map((o, i) => (
              <Link key={o.id} to="/projects/$slug" params={{ slug: o.id }} className="btn btn-outline-primary" style={dl(i * 60)}>
                {o.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </Reveal>
      <CtaBanner k="projects.cta" title="Discuss Your Project" text="Partner with QMEP Electromechanical and Interior Works LLC for dependable MEP and interior fit-out execution across the UAE." button="Discuss Your Project" />
    </>
  );
}
