export const LINKS = {
  github: "https://github.com/Chikothe3rd",
  behance: "https://www.behance.net/zambianscout",
  linkedin: "https://zm.linkedin.com/in/chikoma-sakala-8ab64429b",
  website: "https://chikoma-portfolio.vercel.app",
} as const;

export const PROFILE = {
  name: "Chikoma Sakala",
  brand: "CHIKOMA.",
  roles: "Software Engineer, AI/ML, IT Support & Graphic Designer",
  credential: "ICTAZ Licentiate Member",
  credentialShort: "ICTAZ",
  registryNo: "No. LI003717",
  location: "Lusaka, Zambia",
  email: "sakalajrchikoma@gmail.com",
  phone: "+260 974 039 280",
  phoneHref: "tel:+260974039280",
  github: LINKS.github,
  behance: LINKS.behance,
  linkedin: LINKS.linkedin,
  website: LINKS.website,
  summary:
    "Building reliable software, AI-assisted workflows, enterprise IT infrastructure, and clear visual systems. ICTAZ Licentiate Member focused on practical execution across engineering, operations, and design.",
} as const;

export interface MetricItem {
  value: string;
  label: string;
}

export const HERO_METRICS: MetricItem[] = [
  { value: "2+ Yrs", label: "Enterprise IT" },
  { value: "500+", label: "LMS Users" },
  { value: "1M+", label: "Content Reach" },
];

export const WORK_CATEGORIES = [
  "All",
  "Software & AI",
  "IT Systems",
  "Design",
] as const;

export type WorkCategory = (typeof WORK_CATEGORIES)[number];

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  category: Exclude<WorkCategory, "All" | "Design">;
  role: string;
  status: string;
  year: string;
  summary: string;
  problem: string;
  architecture: string;
  impact: string;
  metrics: MetricItem[];
  tech: string[];
  githubUrl: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "eco-sentinel",
    index: "01",
    title: "ECO-Sentinel",
    category: "Software & AI",
    role: "Builder · PachiPanda Challenge",
    status: "Top 50 Innovator",
    year: "2026",
    summary:
      "Conservation technology software built for the PachiPanda Challenge to support environmental monitoring and response.",
    problem:
      "Local conservation teams need practical, accessible software tools to capture and act on environmental signals without relying on complex legacy platforms.",
    architecture:
      "Structured as a lightweight web and data workflow focused on straightforward field reporting, clear data capture, and actionable status tracking.",
    impact:
      "Recognized among the Top 50 Innovators in Zambia in the PachiPanda Challenge.",
    metrics: [
      { value: "Top 50", label: "Zambia Innovator" },
      { value: "Agri & Eco", label: "Conservation Tech" },
    ],
    tech: ["Software", "Conservation Tech", "Data Systems", "Web App"],
    // Replace with the specific ECO-Sentinel repository URL
    githubUrl: LINKS.github,
  },
  {
    id: "agri-extension",
    index: "02",
    title: "Agri-Extension Platform",
    category: "Software & AI",
    role: "Developer · Green Code Hackathon",
    status: "BongoHive Build",
    year: "2026",
    summary:
      "Digital tool built at BongoHive's Green Code Hackathon to strengthen the daily work of agricultural extension officers in Zambia.",
    problem:
      "Agricultural extension officers coordinate across dispersed farming communities where fragmented record-keeping slows down guidance and follow-up.",
    architecture:
      "Built with React, Node.js, and structured database storage to organize farmer outreach records and simplify field-level decision support.",
    impact:
      "Delivered a working hackathon prototype aimed at streamlining agricultural advisory workflows across Zambia.",
    metrics: [
      { value: "AgriTech", label: "Field Ops" },
      { value: "Zambia", label: "Extension Officers" },
    ],
    tech: ["React", "Node.js", "AgriTech", "Database Systems"],
    // Replace with the specific Agri-Extension Platform repository URL
    githubUrl: LINKS.github,
  },
  {
    id: "enterprise-lms",
    index: "03",
    title: "Enterprise LMS Strategy",
    category: "IT Systems",
    role: "Lead Developer · Impact Hub Lusaka",
    status: "Deployed Internally",
    year: "2025",
    summary:
      "Internal Learning Management System built to run cross-disciplinary training programs and automate learner progress tracking.",
    problem:
      "Impact Hub Lusaka required a high-performance internal platform to manage cross-disciplinary training programs without manual overhead across facilitators, cohorts, and administrative reporting.",
    architecture:
      "Engineered a full-stack LMS aligned with Impact Hub Lusaka's enterprise M365 and Windows/Linux environment, paired with clear documentation and user onboarding.",
    impact:
      "Automated student progress tracking for 500+ users, reducing administrative workflow by 60%.",
    metrics: [
      { value: "500+", label: "Active Users" },
      { value: "60%", label: "Admin Reduction" },
    ],
    tech: ["Full-Stack", "User Architecture", "Analytics", "Enterprise UX"],
    // Replace with the specific Enterprise LMS repository URL
    githubUrl: LINKS.github,
  },
  {
    id: "bwino-health",
    index: "04",
    title: "Bwino Health Ecosystem",
    category: "Software & AI",
    role: "Product Architect",
    status: "Architecture & Prototype",
    year: "2025",
    summary:
      "Unified digital touchpoint connecting AI-assisted diagnostics, remote patient monitoring, and partner pharmacies across Zambia.",
    problem:
      "Traditional healthcare delivery in Zambia suffers from fragmentation. Patients lack a unified digital touchpoint for diagnostics and medication.",
    architecture:
      "Designed as a modular Next.js application unifying patient triage, AI diagnostic workflows, and pharmacy fulfillment behind access controls and data confidentiality standards.",
    impact:
      "Streamlined medication access across 50+ partner pharmacies and provided 24/7 remote patient monitoring via AI diagnostics.",
    metrics: [
      { value: "50+", label: "Partner Pharmacies" },
      { value: "24/7", label: "AI Monitoring" },
    ],
    tech: ["Next.js", "AI Diagnostics", "Product Strategy", "Healthcare Ops"],
    // Replace with the specific Bwino Health repository URL
    githubUrl: LINKS.github,
  },
  {
    id: "cleanlink-zambia",
    index: "05",
    title: "Cleanlink Zambia",
    category: "Software & AI",
    role: "Tech Mentor · Technovation Girls",
    status: "Global Finalist",
    year: "2025",
    summary:
      "Data-driven environmental waste management initiative mentored under Technovation Girls to global finalist recognition.",
    problem:
      "Empowering young women in tech while solving a critical environmental challenge through data-driven waste management in underserved communities.",
    architecture:
      "Mentored product architecture from discovery through mobile design, structured waste-collection reporting flows, and technical pitch validation.",
    impact:
      "Global finalist project that proved the intersection of youth mentorship and scalable environmental technology.",
    metrics: [
      { value: "Global", label: "Finalist Status" },
      { value: "Mobile", label: "Waste Data Flow" },
    ],
    tech: ["Social Impact", "Mobile Strategy", "Mentorship", "Environment Tech"],
    // Replace with the specific Cleanlink Zambia repository URL
    githubUrl: LINKS.github,
  },
];

export interface DesignWork {
  id: string;
  index: string;
  client: "Law Bridge Zambia" | "Zion Visuals";
  title: string;
  category: "Design";
  deliverable: string;
  year: string;
  aspectLabel: string;
  width: number;
  height: number;
  imageSrc: string;
  alt: string;
  description: string;
  behanceUrl: string;
}

export const DESIGN_WORKS: DesignWork[] = [
  {
    id: "law-bridge-campaign",
    index: "01",
    client: "Law Bridge Zambia",
    title: "Civic Legal Literacy Campaign",
    category: "Design",
    deliverable: "Social & Editorial Campaign",
    year: "2024",
    aspectLabel: "4:5 · 800×1000",
    width: 800,
    height: 1000,
    imageSrc: "/design/law-bridge-campaign.svg",
    alt: "Swiss editorial poster specimen for Law Bridge Zambia Civic Legal Literacy Campaign",
    description:
      "Visual direction and editorial card series translating legal concepts into plain-language digital content that contributed to 1M+ campaign reach.",
    // Replace with the specific Behance project URL
    behanceUrl: LINKS.behance,
  },
  {
    id: "law-bridge-web-guides",
    index: "02",
    client: "Law Bridge Zambia",
    title: "Web Platform & Technical Guides",
    category: "Design",
    deliverable: "Web UI & Editorial Systems",
    year: "2024",
    aspectLabel: "16:10 · 1200×750",
    width: 1200,
    height: 750,
    imageSrc: "/design/law-bridge-web-guides.svg",
    alt: "Editorial browser layout and technical guide specimen for Law Bridge Zambia website",
    description:
      "Grid architecture and page templates for the organizational HTML/CSS/JS website alongside structured digital guides authored for public access.",
    // Replace with the specific Behance project URL
    behanceUrl: LINKS.behance,
  },
  {
    id: "zion-visuals-identity",
    index: "03",
    client: "Zion Visuals",
    title: "SME Brand Identity System",
    category: "Design",
    deliverable: "Brand Identity & Grid",
    year: "2021–Present",
    aspectLabel: "1:1 · 900×900",
    width: 900,
    height: 900,
    imageSrc: "/design/zion-visuals-identity.svg",
    alt: "Geometric monogram construction grid and typography specimen for Zion Visuals",
    description:
      "Identity construction grid, clearspace ratios, monochrome palette rules, and typographic guidelines delivered for small businesses under Zion Visuals.",
    // Replace with the specific Behance project URL
    behanceUrl: LINKS.behance,
  },
  {
    id: "zion-visuals-collateral",
    index: "04",
    client: "Zion Visuals",
    title: "Digital & Print Collateral Suite",
    category: "Design",
    deliverable: "Collateral & Visual Direction",
    year: "2021–Present",
    aspectLabel: "4:3 · 1200×900",
    width: 1200,
    height: 900,
    imageSrc: "/design/zion-visuals-collateral.svg",
    alt: "Stationery, business card, and digital masthead collateral suite for Zion Visuals",
    description:
      "Cohesive business stationery, presentation systems, and digital mastheads pairing visual consistency with ongoing client system maintenance.",
    // Replace with the specific Behance project URL
    behanceUrl: LINKS.behance,
  },
];

export interface CredentialItem {
  institution: string;
  title: string;
  type: string;
  detail: string;
}

export const CREDENTIALS: CredentialItem[] = [
  {
    institution: "Cavendish University Zambia",
    title: "BSc in Computing (Merit)",
    type: "Academic Degree",
    detail: "GPA 3.8 · Oct 2026 · ZAQA Verified (NQF Level 7)",
  },
  {
    institution: "ICTAZ",
    title: "Licentiate Member",
    type: "Professional Body",
    detail:
      "Information and Communications Technology Association of Zambia · No. LI003717",
  },
  {
    institution: "Microsoft",
    title: "IT Support Specialist",
    type: "Professional Certificate",
    detail:
      "Secure networking, data backup, cybersecurity, and enterprise troubleshooting",
  },
  {
    institution: "Cisco",
    title: "Security Operations Center (SOC)",
    type: "Course Certificate",
    detail: "Threat monitoring, incident triage, and security operations fundamentals",
  },
  {
    institution: "Johns Hopkins University",
    title: "Web Development (HTML, CSS & JS)",
    type: "Course Certificate",
    detail: "Responsive front-end architecture and interactive web applications",
  },
  {
    institution: "Adobe",
    title: "Graphic Designer",
    type: "Professional Certificate",
    detail: "Visual identity, layout systems, and digital communication design",
  },
];

export interface LeadershipItem {
  title: string;
  organization: string;
  description: string;
}

export const LEADERSHIP_INITIATIVES: LeadershipItem[] = [
  {
    title: "Technovation Girls Mentor",
    organization: "Cleanlink Zambia",
    description:
      "Leading young innovators in building Cleanlink Zambia—a bridge between tech and environment.",
  },
  {
    title: "Smart Solar Edu-hubs",
    organization: "Youthteammup",
    description:
      "Architecting digital solutions for sustainable education hubs under Youthteammup.",
  },
];

export interface SkillGroup {
  index: string;
  title: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: "01",
    title: "Software & AI",
    skills: [
      "React",
      "Next.js",
      "Vue.js",
      "Node.js",
      "TypeScript",
      "HTML / CSS / JS",
      "Python / Bash",
      "AI & Data Systems",
      "Usability Testing",
    ],
  },
  {
    index: "02",
    title: "IT Infrastructure",
    skills: [
      "Windows / Linux / macOS",
      "LAN / WAN & Wi-Fi",
      "Firewall & Connectivity",
      "Workstation Deployment",
      "Hardware Diagnostics",
      "Active Directory",
    ],
  },
  {
    index: "03",
    title: "Security & Ops",
    skills: [
      "User Access Controls",
      "Patching & Virus Scanning",
      "Backup & Disaster Recovery",
      "SOC Fundamentals",
      "ICT Standards (ICTAZ)",
      "Technical Documentation",
    ],
  },
  {
    index: "04",
    title: "Design & Content",
    skills: [
      "Graphic Design",
      "Brand Identity",
      "UI / UX Prototyping",
      "Adobe Photoshop",
      "Canva Pro",
      "Figma",
      "Digital Communications",
    ],
  },
];

export interface ExperienceItem {
  period: string;
  title: string;
  organization: string;
  description: string;
  highlight?: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "Jun 2026 – Nov 2026",
    title: "IT Assistant",
    organization: "Quest Financial Services",
    description:
      "Provided Tier 1–2 ICT support across workstations, printers, and peripherals. Supported LAN/WAN/firewall diagnostics, patching, user access controls, and backup/DR operations.",
    highlight: "Tier 1–2 Enterprise ICT",
  },
  {
    period: "Feb 2026 – Apr 2026",
    title: "Program Support & Usability Tester",
    organization: "Impact Hub Lusaka · ASM Digital System",
    description:
      "In collaboration with UNDP and the Ministry of Mines. Conducted usability testing, documented platform issues, and guided stakeholder onboarding.",
    highlight: "UNDP & Ministry of Mines",
  },
  {
    period: "May 2025 – Jan 2026",
    title: "IT & Communications Officer",
    organization: "Impact Hub Lusaka",
    description:
      "Contributed to designing, deploying, and testing an internal LMS (500+ users), authored technical guides, and maintained daily ICT operations.",
    highlight: "500+ LMS Users · 60% Admin Reduction",
  },
  {
    period: "Mar 2024 – Apr 2025",
    title: "Technical Support Officer (Part-Time)",
    organization: "UN Youth Chapter, Cavendish University",
    description:
      "Installed and tested communication software while supporting networking, projectors, and audiovisual equipment for events and meetings.",
    highlight: "AV & Event Infrastructure",
  },
  {
    period: "May 2023 – Jan 2024",
    title: "Web Developer & Graphic Designer",
    organization: "Law Bridge Zambia",
    description:
      "Built and maintained organizational web pages (HTML/CSS/JS), ran usability checks, and designed digital campaigns reaching 1M+ views.",
    highlight: "1M+ Content Reach",
  },
  {
    period: "Jun 2021 – Present",
    title: "Founder – IT Technician & Designer",
    organization: "Zion Visuals",
    description:
      "Delivering IT maintenance, workstation security updates, and brand identity design for small businesses.",
    highlight: "Independent Practice",
  },
];
