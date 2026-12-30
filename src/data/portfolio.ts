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
  github: "https://github.com/ChikomaSakala",
  linkedin: "https://zm.linkedin.com/in/chikoma-sakala-8ab64429b",
  website: "https://chikoma-portfolio.vercel.app",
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
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "bwino-health",
    index: "01",
    title: "Bwino Health Ecosystem",
    category: "Software & AI",
    role: "Product Architect",
    status: "Architecture & Prototype",
    year: "2025",
    summary:
      "Unified digital touchpoint connecting AI-assisted diagnostics, remote patient monitoring, and partner pharmacies across Zambia.",
    problem:
      "Traditional healthcare delivery in Zambia suffers from fragmentation. Patients lack a unified digital touchpoint for diagnostics and medication, leading to delayed triage, disconnected pharmacy stock visibility, and gaps in follow-up monitoring.",
    architecture:
      "Designed as a modular Next.js application unifying patient triage, AI diagnostic workflows, and pharmacy fulfillment coordination. Separates clinical intake, AI inference pipelines, and partner pharmacy routing behind strict access controls and healthcare data confidentiality standards.",
    impact:
      "Streamlined medication access across 50+ partner pharmacies and provided 24/7 remote patient monitoring via AI diagnostics.",
    metrics: [
      { value: "50+", label: "Partner Pharmacies" },
      { value: "24/7", label: "AI Monitoring" },
    ],
    tech: ["Next.js", "AI Diagnostics", "Product Strategy", "Healthcare Ops"],
  },
  {
    id: "enterprise-lms",
    index: "02",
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
      "Engineered a full-stack LMS aligned with Impact Hub Lusaka's enterprise M365 and Windows/Linux environment. Combines structured cohort administration, role-based learner access, automated progress tracking, reporting analytics, and practical technical documentation for end-user onboarding.",
    impact:
      "Automated student progress tracking for 500+ users, reducing administrative workflow by 60%.",
    metrics: [
      { value: "500+", label: "Active Users" },
      { value: "60%", label: "Admin Reduction" },
    ],
    tech: ["Full-Stack", "User Architecture", "Analytics", "Enterprise UX"],
  },
  {
    id: "cleanlink-zambia",
    index: "03",
    title: "Cleanlink Zambia",
    category: "Software & AI",
    role: "Tech Mentor · Technovation Girls",
    status: "Global Finalist",
    year: "2025",
    summary:
      "Data-driven environmental waste management initiative mentored under Technovation Girls to global finalist recognition.",
    problem:
      "Empowering young women in tech while solving a critical environmental challenge through data-driven waste management in underserved urban communities.",
    architecture:
      "Mentored product architecture from field discovery through mobile application design, structured waste-collection reporting flows, geospatial prioritization logic, and technical pitch validation under Technovation Girls.",
    impact:
      "Global finalist project that proved the intersection of youth mentorship and scalable environmental technology.",
    metrics: [
      { value: "Global", label: "Finalist Status" },
      { value: "Mobile", label: "Waste Data Flow" },
    ],
    tech: ["Social Impact", "Mobile Strategy", "Mentorship", "Environment Tech"],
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
    title: "BSc Computer Science",
    type: "Academic Degree",
    detail:
      "Merit · GPA 3.8 · Data Structures & Algorithms, Artificial Intelligence, Network Security, Enterprise Networking.",
  },
  {
    institution: "Johns Hopkins University",
    title: "Healthcare IT Support",
    type: "Specialization",
    detail:
      "Clinical IT operations, health data confidentiality, and structured systems support.",
  },
  {
    institution: "ICTAZ",
    title: "Licentiate Member",
    type: "Professional Body",
    detail:
      "Information and Communications Technology Association of Zambia · No. LI003717.",
  },
  {
    institution: "Microsoft",
    title: "IT Support Specialist",
    type: "Professional Certificate",
    detail:
      "Enterprise desktop and network troubleshooting, Active Directory, backup, and endpoint security.",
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
      "Next.js",
      "React",
      "TypeScript",
      "Python / Bash Automation",
      "HTML5 / CSS3 / JavaScript",
      "PHP / MySQL",
      "Prisma",
      "AI Diagnostics",
      "System Architecture",
    ],
  },
  {
    index: "02",
    title: "IT Infrastructure",
    skills: [
      "Windows / Linux Admin",
      "Networking (TCP/IP)",
      "Hardware Diagnostics",
      "LAN Troubleshooting",
      "Active Directory",
      "Virtualization",
    ],
  },
  {
    index: "03",
    title: "Security & Governance",
    skills: [
      "Cybersecurity Awareness",
      "Endpoint Security",
      "Data Confidentiality",
      "ICT Standards",
      "ITIL / ITSM Practices",
      "Asset Management",
    ],
  },
  {
    index: "04",
    title: "Design & Content",
    skills: [
      "Graphic Design",
      "UI/UX Design",
      "Figma",
      "Adobe Creative Cloud",
      "Digital Marketing",
      "Content Creation (Viral Strategy)",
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
    period: "Oct 2025 – Present",
    title: "IT and Communications Officer (Volunteer)",
    organization: "Impact Hub Lusaka",
    description:
      "Providing frontline IT support across Windows/Linux environments. Developed a custom Learning Management System (LMS) and managed M365 ecosystems, network infrastructure, and automation.",
    highlight: "500+ LMS Users · 60% Admin Reduction",
  },
  {
    period: "Mar 2025 – Jan 2026",
    title: "IT Support Officer (Part-Time)",
    organization: "UN Youth Chapter Cavendish",
    description:
      "Managed AV systems, communication tools (Teams/Zoom/Outlook), and internal digital platforms. Increased user engagement by 70% through technical training initiatives.",
    highlight: "+70% User Engagement",
  },
  {
    period: "Mar 2024 – Dec 2024",
    title: "Graphic Designer & Web Developer (Intern)",
    organization: "Law Bridge Zambia",
    description:
      "Led technical development of the organizational website using HTML/CSS/JS. Authored technical guides and spearheaded viral content creation reaching 1M+ views.",
    highlight: "1M+ Content Reach",
  },
  {
    period: "Jun 2021 – Present",
    title: "Founder – IT Technician & Designer",
    organization: "Zion Visuals",
    description:
      "Directing end-to-end digital services for small businesses, including system maintenance, security updates, and comprehensive brand identity design.",
    highlight: "End-to-End IT & Identity",
  },
];
