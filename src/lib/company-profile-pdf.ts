import { company, faqs, lifecycle, processSteps, services, whyUs } from "@/lib/site";
import { selectedProjects } from "@/lib/projects";

/** Company profile PDF generated only from existing site content.
 * No certificates, staff numbers or project counts are invented: only the
 * 6 services and 6 selected projects already published on qmep.ae appear. */
function lines(): string[] {
  const out: string[] = [
    company.name,
    "MEP & Interior Fit-Out Contractor — Dubai, UAE",
    `Established ${company.established} in Dubai. Nearly 20 years of UAE MEP and interior fit-out experience.`,
    "",
    "CONTACT",
    company.address,
    `Phone: ${company.phone}  |  Mobile / WhatsApp: ${company.mobile}`,
    `Email: ${company.email}  |  Hours: ${company.hours}`,
    "Web: https://www.qmep.ae",
    "",
    "SERVICES",
  ];
  for (const s of services) out.push(`- ${s.title}: ${s.summary}`);
  out.push("", "PROJECT LIFECYCLE");
  for (const s of processSteps) out.push(`- ${s.title}: ${s.text}`);
  out.push("", "CAPABILITIES");
  for (const l of lifecycle) out.push(`- ${l.title}: ${l.text}`);
  out.push("", "WHY QMEP");
  for (const w of whyUs) out.push(`- ${w.title}: ${w.text}`);
  out.push(
    "",
    "QUALITY, HSE & SUSTAINABILITY",
    "QMEP operates under formal Quality, HSE and Sustainability Policies, with QA/QC and HSE supervision, UAE regulatory compliance, authority submissions and inspections, testing, adjusting and commissioning (TAB), snagging, handover, DLP, O&M and AMC support.",
    "",
    `SELECTED PROJECT EXPERIENCE (${selectedProjects.length} published projects)`,
  );
  for (const p of selectedProjects) {
    out.push(`- ${p.title} (${p.sector}, ${p.location})`);
    out.push(`  ${p.overview}`);
    out.push(`  Scope: ${p.scope.join("; ")}`);
  }
  out.push("", "SECTORS", "Healthcare, cultural heritage, residential, commercial and retail, hospitality and restaurants, and industrial developments across Dubai, Abu Dhabi and the wider UAE.", "", "FAQ");
  for (const f of faqs) out.push(`Q: ${f.q}`, `A: ${f.a}`);
  out.push("", "Client, consultant and main-contractor names are confidential and are shared through formal prequalification on request.");
  return out;
}

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)").replace(/[^\x20-\x7E]/g, "-");

function wrap(text: string, width = 92): string[] {
  if (!text) return [""];
  const words = text.split(/\s+/);
  const rows: string[] = [];
  let row = "";
  for (const w of words) {
    if ((row + " " + w).trim().length > width) { rows.push(row.trim()); row = w; }
    else row += " " + w;
  }
  if (row.trim()) rows.push(row.trim());
  return rows;
}

/** Minimal dependency-free PDF (Helvetica text pages). */
export function companyProfilePdf(): Uint8Array {
  const rows = lines().flatMap((l) => wrap(l));
  const perPage = 46;
  const pages: string[][] = [];
  for (let i = 0; i < rows.length; i += perPage) pages.push(rows.slice(i, i + perPage));

  const objects: string[] = [];
  const add = (body: string) => { objects.push(body); return objects.length; };
  // 1 catalog, 2 pages, 3 font; page/content objects follow.
  const pageIds: number[] = [];
  const contentIds: number[] = [];
  pages.forEach((page, pi) => {
    const stream = [
      "BT /F1 11 Tf 14 TL 48 792 Td",
      ...page.map((r, i) => `${i === 0 && pi === 0 ? "/F1 16 Tf " : ""}(${esc(r)}) Tj T*${i === 0 && pi === 0 ? " /F1 11 Tf" : ""}`),
      "ET",
    ].join("\n");
    contentIds.push(add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`));
    pageIds.push(0); // filled below, keeps numbering simple
  });
  pages.forEach((_, pi) => {
    pageIds[pi] = add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents ${contentIds[pi]! + 3} 0 R /Resources << /Font << /F1 3 0 R >> >> >>`);
  });
  const all = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    `<< /Type /Pages /Kids [${pageIds.map((id) => `${id + 3} 0 R`).join(" ")}] /Count ${pages.length} >>`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    ...objects,
  ];
  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];
  all.forEach((body, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${all.length + 1}\n0000000000 65535 f \n`;
  for (const o of offsets) pdf += `${String(o).padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${all.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new TextEncoder().encode(pdf);
}
