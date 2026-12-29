import dubaiHospitalAsset from "@/assets/project-dubai-hospital.webp.asset.json";
import heritageVillageAsset from "@/assets/project-heritage-village.webp.asset.json";
import alLehbabVillasAsset from "@/assets/project-al-lehbab-villas.webp.asset.json";
import alWarqaG9Asset from "@/assets/project-al-warqa-g9.webp.asset.json";
import sushiWamaAsset from "@/assets/project-sushiwama.webp.asset.json";
import yabaEntranceAsset from "@/assets/project-yaba-arzaz-entrance.webp.asset.json";
import yabaSiteAsset from "@/assets/project-yaba-arzaz-site.webp.asset.json";

export type ProjectCategory = "All" | "Healthcare & Cultural" | "Residential" | "Hospitality & Fit-Out";

export type PortfolioProject = {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  sector: string;
  category: Exclude<ProjectCategory, "All">;
  location: string;
  icon: string;
  image: string;
  galleryImage?: string;
  projectType?: string;
  contractor: string;
  overview: string;
  scope: string[];
};

export const projectFilters: readonly ProjectCategory[] = [
  "All",
  "Healthcare & Cultural",
  "Residential",
  "Hospitality & Fit-Out",
] as const;

// Selected project experience. Client, consultant and main-contractor names are confidential: never list them here.
export const selectedProjects: PortfolioProject[] = [
  {
    id: "oncology-center-dubai-hospital",
    code: "01",
    title: "Construction of Oncology Center – Dubai Hospital",
    shortTitle: "Oncology Center – Dubai Hospital",
    sector: "Healthcare",
    category: "Healthcare & Cultural",
    location: "Dubai, UAE",
    icon: "fa-hospital",
    image: dubaiHospitalAsset.url,
    contractor: "QMEP Electromechanical and Interior Works LLC",
    overview:
      "Construction of a dedicated Oncology Center at Dubai Hospital, requiring coordinated electromechanical installations to meet the functional, technical and operational standards of a specialized healthcare facility.",
    scope: [
      "HVAC Systems",
      "Ventilation Systems",
      "Electrical Systems",
      "Plumbing Systems",
      "Drainage Systems",
      "Firefighting Systems",
      "Fire Detection & Alarm Systems",
      "Central Battery System (CBS)",
      "Testing & Commissioning of MEP Systems",
    ],
  },
  {
    id: "dubai-heritage-village-al-shindagha",
    code: "02",
    title: "Construction & Renovation of Dubai Heritage Village – Al Shindagha",
    shortTitle: "Dubai Heritage Village – Al Shindagha",
    sector: "Cultural Heritage & Renovation",
    category: "Healthcare & Cultural",
    location: "Al Shindagha, Dubai, UAE",
    icon: "fa-landmark",
    image: heritageVillageAsset.url,
    contractor: "QMEP Electromechanical and Interior Works LLC",
    overview:
      "Construction and renovation works at Dubai Heritage Village in historic Al Shindagha, integrating modern building services while respecting the Emirate's cultural and architectural heritage.",
    scope: [
      "HVAC Systems",
      "Ventilation Systems",
      "Electrical Systems",
      "Plumbing Systems",
      "Drainage Systems",
      "Firefighting Systems",
      "Fire Detection & Alarm Systems",
      "Central Battery System (CBS)",
      "Testing & Commissioning of MEP Systems",
    ],
  },
  {
    id: "15-villas-al-lehbab-dubai",
    code: "03",
    title: "Construction of 15 Villas – Al Lehbab, Dubai",
    shortTitle: "15 Residential Villas – Al Lehbab",
    sector: "Residential Development",
    category: "Residential",
    location: "Al Lehbab, Dubai, UAE",
    icon: "fa-home",
    image: alLehbabVillasAsset.url,
    contractor: "QMEP Electromechanical and Interior Works LLC",
    overview:
      "Complete electromechanical and specialist building services for 15 modern residential villas in Al Lehbab, Dubai, delivered for occupant comfort, safety and operational reliability.",
    scope: [
      "Mechanical Works (HVAC & Ventilation)",
      "Electrical Power Distribution & Lighting",
      "Plumbing & Domestic Water Supply",
      "Soil, Waste & Stormwater Drainage",
      "Complete Firefighting Systems",
      "Fire Detection & Alarm Systems",
      "Extra-Low Voltage (ELV) Systems",
    ],
  },
  {
    id: "g9-residential-building-al-warqa",
    code: "04",
    title: "Construction of G+9 Residential Building – Al Warqa, Dubai",
    shortTitle: "G+9 Residential Building – Al Warqa",
    sector: "Residential Development",
    category: "Residential",
    location: "Al Warqa, Dubai, UAE",
    icon: "fa-building",
    image: alWarqaG9Asset.url,
    contractor: "QMEP Electromechanical and Interior Works LLC",
    overview:
      "Execution and coordination of complete mechanical, electrical and plumbing installations for a G+9 residential building comprising ground floor and nine upper floors in Al Warqa, Dubai.",
    scope: [
      "Complete MEP Installation Works",
      "HVAC Systems & Associated Mechanical Services",
      "Electrical Power Distribution & Lighting",
      "Plumbing, Water Supply & Drainage Systems",
      "Structural & Architectural MEP Coordination",
      "Testing, Commissioning & Authority Inspections",
    ],
  },
  {
    id: "sushiwama-restaurant-yas-mall",
    code: "05",
    title: "SushiWama Restaurant – Yas Mall, Abu Dhabi",
    shortTitle: "SushiWama Restaurant – Yas Mall",
    sector: "Hospitality & Fit-Out",
    category: "Hospitality & Fit-Out",
    location: "Yas Mall, Abu Dhabi, UAE",
    icon: "fa-utensils",
    image: sushiWamaAsset.url,
    projectType: "Restaurant – Design & Build / Fit-Out",
    contractor: "QMEP Electromechanical and Interior Works LLC",
    overview:
      "Design, construction and turnkey interior fit-out for SushiWama Restaurant at Yas Mall, Abu Dhabi, integrating contemporary architectural finishes, interior elements and full restaurant MEP services.",
    scope: [
      "Design & Construction Coordination",
      "Complete Interior Fit-Out Works",
      "Mechanical, Electrical & Plumbing (MEP) Works",
      "Architectural Finishes & Lighting Integration",
      "Authority Compliance & Operational Handover",
    ],
  },
  {
    id: "yaba-arzaz-restaurant-awqaff-mall",
    code: "06",
    title: "YABA ARZAZ Restaurant – Awqaff Mall, Dubai",
    shortTitle: "YABA ARZAZ Restaurant – Awqaff Mall",
    sector: "Hospitality & Fit-Out",
    category: "Hospitality & Fit-Out",
    location: "Awqaff Mall, Dubai, UAE",
    icon: "fa-store",
    image: yabaEntranceAsset.url,
    galleryImage: yabaSiteAsset.url,
    projectType: "Restaurant – Design & Build",
    contractor: "QMEP Electromechanical and Interior Works LLC",
    overview:
      "BIM-based design and construction of YABA ARZAZ Restaurant at Awqaff Mall, Dubai, delivered through an integrated design-and-build approach combining architectural, structural and MEP systems.",
    scope: [
      "BIM-Based Design & Multidisciplinary Coordination",
      "Construction & Interior Fit-Out Works",
      "Mechanical, Electrical & Plumbing (MEP) Works",
      "Testing, Adjusting & Balancing (TAB)",
      "Testing & Commissioning of All Installed Systems",
      "Statutory Authority Inspections, Approvals & Handover",
    ],
  },
];

// Project pictures preloaded like service pictures (Shahin 2026-12-24/26):
// already loaded + idle pre-decoded before scrolling to Projects, so no
// navy placeholder / late pop on fast scroll. Featured = home tab order.
export const projectImageUrls: string[] = selectedProjects.map((p) => p.image);
export const featuredProjectImageUrls: string[] = [
  selectedProjects[0]!.image,
  selectedProjects[1]!.image,
  selectedProjects[2]!.image,
  selectedProjects[5]!.image,
];
