import hvacAsset from "@/assets/service-hvac.webp.asset.json";
const hvac = hvacAsset.url;
import electricalAsset from "@/assets/service-electrical.webp.asset.json";
const electrical = electricalAsset.url;
import plumbingAsset from "@/assets/service-plumbing.webp.asset.json";
const plumbing = plumbingAsset.url;
import fireAsset from "@/assets/service-fire.webp.asset.json";
const fire = fireAsset.url;
import elvAsset from "@/assets/service-elv.webp.asset.json";
const elv = elvAsset.url;
import interiorSiteAsset from "@/assets/service-interior-card.webp.asset.json";
const interior = interiorSiteAsset.url;

// Company details shown on the site. Licence and registration numbers are confidential: never add them here.
export const company = {
  name: "QMEP Electromechanical and Interior Works LLC",
  legalName: "QMEP Electromechanical Works LLC",
  short: "QMEP",
  phone: "+971 4 229 7339",
  phoneHref: "tel:+97142297339",
  mobile: "+971 58 593 3214",
  mobileHref: "tel:+971585933214",
  fax: "+971 4 229 7449",
  whatsappHref: "https://wa.me/971585933214?text=Hi%20QMEP%2C%20I%27d%20like%20to%20inquire%20about%20a%20project%20quotation.",
  whatsappAmcHref: "https://wa.me/971585933214?text=Hi%20QMEP%2C%20I%27d%20like%20to%20inquire%20about%20an%20AMC%20%2F%20maintenance%20contract.",
  whatsappCareersHref: "https://wa.me/971585933214?text=Hi%20QMEP%2C%20I%27d%20like%20to%20inquire%20about%20career%20opportunities.",
  facebookHref: "https://facebook.com/people/QMEP-Electromechanical-And-Interior-Works-LLC/61597506310391/",
  youtubeHref: "https://youtube.com/@qmepuae",
  email: "info@qmep.ae",
  address: "Office 101-519, Hor Al Anz, Deira, P.O. Box 66916, Dubai, UAE",
  hours: "Mon – Sat, 8:00 AM – 6:00 PM",
  established: "2007",
};

export type Service = {
  slug: string;
  title: string;
  icon: string;
  image: string;
  summary: string;
  items: string[];
  cta: string;
};

export const services: Service[] = [
  {
    slug: "mechanical",
    title: "HVAC & Mechanical Systems",
    icon: "fa-snowflake",
    image: hvac,
    summary: "Chilled-water and air-side systems balanced for comfort and indoor air quality — HVAC, ventilation, smoke extraction, stairwell pressurisation and hot-water plant, verified by TAB.",
    items: [
      "MEP Design, 3D Modelling & BIM Coordination",
      "HVAC & Chilled Water Systems",
      "Ventilation & Air Distribution Networks",
      "Smoke Extraction & Stairwell Pressurisation",
      "Hot Water & Boiler Systems",
      "Testing, Adjusting & Commissioning (TAB)",
    ],
    cta: "Enquire About HVAC & Mechanical",
  },
  {
    slug: "electrical",
    title: "Electrical Systems",
    icon: "fa-bolt",
    image: electrical,
    summary: "Safe, reliable power from distribution boards to final circuits — lighting and emergency lighting with central battery backup, small power, earthing and lightning protection.",
    items: [
      "Power Distribution Systems",
      "Lighting & Emergency Lighting Systems",
      "Central Battery Systems (CBS)",
      "Small Power & Electrical Infrastructure",
      "Earthing & Lightning Protection",
      "Authority Approvals, Testing & Commissioning",
    ],
    cta: "Enquire About Electrical Systems",
  },
  {
    slug: "plumbing",
    title: "Plumbing & Drainage Systems",
    icon: "fa-faucet",
    image: plumbing,
    summary: "Water in, waste out, no surprises — domestic supply and storage, sanitary plumbing, soil/waste and stormwater drainage with pumping systems sized for the building.",
    items: [
      "Domestic Water Supply Systems",
      "Sanitary Plumbing & Installations",
      "Soil & Waste Drainage Systems",
      "Stormwater Drainage Networks",
      "Associated Pumping Systems",
      "Water Storage, Pumping & Hot Water Distribution",
    ],
    cta: "Enquire About Plumbing & Drainage",
  },
  {
    slug: "fire-protection",
    title: "Fire & Life Safety Systems",
    icon: "fa-fire-extinguisher",
    image: fire,
    summary: "Life-safety systems that detect early and fight fast — addressable fire alarm, emergency lighting and exit signage, fire pumps, sprinklers, hydrants and hose reels to UAE fire codes.",
    items: [
      "Addressable & Conventional Fire Alarm Systems",
      "Smoke & Heat Detectors, Call Points & Panels",
      "Emergency Lighting & Exit Signage",
      "Fire Pumps, Sprinklers & Fire Hydrants",
      "Hose Reels & Landing Valves",
      "Fire Extinguishers & Piping Networks",
    ],
    cta: "Enquire About Fire & Life Safety",
  },
  {
    slug: "elv",
    title: "ELV, Security & Smart Building",
    icon: "fa-network-wired",
    image: elv,
    summary: "One connected building — IP CCTV, biometric access control, BMS monitoring, intercom, gate barriers and Wi-Fi infrastructure integrated with the MEP systems we deliver.",
    items: [
      "IP-Based CCTV Surveillance Systems",
      "Electronic & Biometric Access Control",
      "Building Management Systems (BMS)",
      "Audio & Video Intercom Systems",
      "Gate Barrier & Vehicle Access Control",
      "Wi-Fi & Wireless Network Infrastructure",
    ],
    cta: "Enquire About ELV & Smart Systems",
  },
  {
    slug: "interior",
    title: "Interior Design & Fit-Out",
    icon: "fa-paint-roller",
    image: interior,
    summary: "Restaurant, retail and commercial fit-outs where finishes and MEP are one package — space planning, partitions and ceilings, flooring, wall finishes and bespoke joinery.",
    items: [
      "Concept, Space Planning, 3D & BIM Modelling",
      "Civil & Architectural Fit-Out Works",
      "Gypsum Partitions & Decorative Ceilings",
      "Marble, Stone, Tile, Vinyl & Timber Flooring",
      "Wall Finishes, Panelling, Cladding & Painting",
      "Bespoke Joinery & Woodworks",
      "Commercial & Hospitality Fit-Out with MEP Integration",
    ],
    cta: "Enquire About Interior Fit-Out",
  },
];

// MEP capabilities across the project lifecycle, worded as in the client's PQ document.
export const lifecycle = [
  { icon: "fa-drafting-compass", title: "MEP Design & Engineering", text: "Concept design, detailed engineering, technical drawings, 3D modelling, BIM coordination and design development." },
  { icon: "fa-stamp", title: "Authority Approvals & Compliance", text: "Preparation and submission of technical documentation, coordination with relevant authorities and securing design and installation approvals." },
  { icon: "fa-truck-loading", title: "Procurement & Material Supply", text: "Sourcing, technical evaluation, procurement and supply of approved MEP equipment, materials and accessories." },
  { icon: "fa-sliders-h", title: "Testing, Adjusting & Commissioning", text: "Inspection, testing, system balancing, commissioning and performance verification for operational efficiency and compliance." },
  { icon: "fa-tasks", title: "Snagging & Defect Rectification", text: "Systematic identification, rectification and closure of outstanding works and defects to achieve completion and handover." },
  { icon: "fa-clipboard-check", title: "Authority Inspections & Handover", text: "Coordination of authority inspections, technical documentation, required clearances and final project handover." },
  { icon: "fa-shield-alt", title: "Defects Liability Period (DLP)", text: "Technical assistance, defect rectification and maintenance support throughout the contractual defects liability period." },
  { icon: "fa-tools", title: "Operation & Maintenance (O&M)", text: "Preventive and corrective maintenance, equipment servicing, system optimization and technical support." },
  { icon: "fa-calendar-check", title: "Annual Maintenance Contracts (AMC)", text: "Tailored maintenance programmes for the reliability, safety, efficiency and longevity of building services installations." },
];

export const whyUs = [
  { icon: "fa-award", title: "Quality Excellence", text: "Maintaining high standards of workmanship, technical compliance and quality assurance at every stage." },
  { icon: "fa-stopwatch", title: "Speed & Efficiency", text: "Optimizing resources, streamlining processes and adopting proactive execution for timely completion." },
  { icon: "fa-history", title: "Nearly 20 Years in UAE", text: "Established in 2007 in Dubai, delivering turnkey MEP and interior solutions." },
  { icon: "fa-handshake", title: "Client Satisfaction", text: "Tailored engineering solutions, accountability, lasting relationships and dependable after-sales support." },
  { icon: "fa-drafting-compass", title: "Technical Excellence", text: "Experienced engineers, 3D/BIM coordination, skilled workforce and modern construction practices." },
  { icon: "fa-hard-hat", title: "HSE & Sustainability", text: "Committed to zero harm, safe workplaces, UAE regulatory compliance and environmental responsibility." },
  { icon: "fa-chart-line", title: "Continuous Improvement", text: "Building a culture of accountability, teamwork, innovation and operational excellence." },
];

export const processSteps = [
  { title: "Design, BIM & Approvals", text: "Concept design, detailed engineering, 3D modelling, BIM coordination and securing authority design approvals." },
  { title: "Procurement & Supply", text: "Sourcing, technical evaluation, procurement and supply of approved MEP equipment, materials and accessories." },
  { title: "Installation & Fit-Out", text: "Coordinated execution of MEP, fire & life safety, ELV and interior fit-out works under strict QA/QC and HSE controls." },
  { title: "Testing, TAB & Handover", text: "Testing, adjusting and balancing, snagging, defect rectification, authority inspections and final project handover." },
  { title: "DLP, O&M & AMC Support", text: "Defects Liability Period support, preventive and corrective O&M, and tailored Annual Maintenance Contracts." },
];

export const faqs = [
  { q: "What services does QMEP provide?", a: "QMEP Electromechanical and Interior Works LLC delivers turnkey MEP services (HVAC, electrical, plumbing, drainage, smoke management, hot water & boilers), Fire & Life Safety systems, ELV, Security & BMS systems, Interior Design & Fit-Out works, plus DLP, O&M and Annual Maintenance Contracts (AMC)." },
  { q: "When was QMEP established?", a: "QMEP was established in 2007 in Dubai, UAE, and brings nearly 20 years of industry experience delivering turnkey MEP solutions for construction and development projects." },
  { q: "Which project sectors do you serve?", a: "We deliver MEP and interior fit-out solutions across healthcare, cultural heritage, residential developments, commercial and retail spaces, hospitality and restaurants, and industrial developments across the UAE." },
  { q: "Does QMEP cover the full project lifecycle?", a: "Yes. We cover concept design, 3D/BIM coordination and authority approvals through procurement, installation, testing, adjusting and commissioning (TAB), snagging, authority inspections, handover, DLP, O&M and AMC." },
  { q: "How do you manage Quality, HSE and Sustainability?", a: "QMEP operates under formal Quality, HSE and Sustainability Policies led by management, with dedicated QA/QC Engineers and HSE Officers ensuring UAE regulatory compliance, defect prevention, zero-harm workplaces and sustainable construction practices." },
  { q: "Which areas of the UAE do you operate in?", a: "Headquartered in Deira, Dubai (Office 101-519, Hor Al Anz), we execute MEP and interior fit-out projects across Dubai, Abu Dhabi and the wider UAE." },
  { q: "How can I request a quotation or pre-qualification proposal?", a: "Submit your project requirements via our website quotation form, call our Dubai office on +971 4 229 7339, or reach us on WhatsApp at +971 58 593 3214." },
];

// Service card pictures, preloaded in the page head (low priority, after
// the hero) so they are already downloaded/decoded before the visitor
// scrolls to the services section — no late pop-in on phones.
export const serviceImageUrls: string[] = services.map((s) => s.image);
