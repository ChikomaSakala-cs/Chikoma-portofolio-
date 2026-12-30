export const LINKS = {
  github: "https://github.com/Chikothe3rd",
  behance: "https://www.behance.net/zambianscout/projects",
  behanceLabel: "behance.net/zambianscout/projects",
  linkedin: "https://www.linkedin.com/in/chikoma-sakala-8ab64429b/",
  website: "https://chikoma-portfolio.vercel.app",
} as const;

export const PROFILE = {
  name: "Chikoma Sakala",
  brand: "CHIKOMA.",
  roles: "Software Engineer, Web Developer, Cybersecurity & Graphic Designer",
  credential: "ICTAZ Licentiate Member",
  credentialShort: "ICTAZ",
  registryNo: "No. LI003717",
  location: "Lusaka, Zambia",
  email: "sakalajrchikoma@gmail.com",
  phone: "+260 974 039 280",
  phoneHref: "tel:+260974039280",
  github: LINKS.github,
  behance: LINKS.behance,
  behanceLabel: LINKS.behanceLabel,
  linkedin: LINKS.linkedin,
  website: LINKS.website,
  summary:
    "Computing graduate (Merit, GPA 3.8) building web and database-backed software, enterprise IT systems, and visual design for real-world challenges across Zambia—from ZRA tax validation and telecom telemetry to conservation and mining digitization.",
} as const;

export interface MetricItem {
  value: string;
  label: string;
}

export const HERO_METRICS: MetricItem[] = [
  { value: "3.8 GPA", label: "BSc Computing (Merit)" },
  { value: "2+ Yrs", label: "Enterprise IT & Web" },
  { value: "500+", label: "LMS Users" },
  { value: "1M+", label: "Content Reach" },
];

export const STORY = {
  headline: "From visual craft to systems built for Zambia.",
  paragraphs: [
    "I started out designing brand identities through Zion Visuals and building public web pages and civic campaigns at Law Bridge Zambia. That early mix of design and web development taught me a simple rule: technology only matters when ordinary people can actually understand and use it.",
    "While completing my BSc in Computing (Merit, GPA 3.8) at Cavendish University—focusing on data structures, artificial intelligence, enterprise networking, and network security—I stepped into frontline IT operations. I supported campus infrastructure at the UN Youth Chapter, helped deploy an internal LMS for 500+ learners at Impact Hub Lusaka, tested the ASM Digital System alongside UNDP and the Ministry of Mines and Minerals Development, and handled Tier 1–2 enterprise support, networking, and security operations at Quest Financial Services.",
    "Today, those disciplines converge in software built for real bottlenecks on the ground: automated ZRA invoice validation, telecom tower anomaly detection, campus ordering logistics, conservation technology, and agricultural tools—paired with clean visual communication on Behance.",
  ],
  ledger: [
    { label: "Base", value: "Lusaka, Zambia (Open nationwide)" },
    { label: "Discipline", value: "Software · AI · Security · Design" },
    { label: "Degree", value: "BSc Computing · Merit (3.8 GPA)" },
    { label: "ZAQA Ref", value: "CERT-2026-048641 (NQF Level 7)" },
    { label: "Registry", value: "ICTAZ Licentiate · LI003717" },
  ],
} as const;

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
  githubUrl?: string;
  liveUrl?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "smart-invoice-validator",
    index: "01",
    title: "Smart Invoice & Tax Validator",
    category: "Software & AI",
    role: "Full-Stack & QA · Automated Tests",
    status: "Live Tool",
    year: "2026",
    summary:
      "Browser tool validating CSV, JSON, and XML invoices for TPIN, date, and VAT errors prior to ZRA submission, displaying corrections side-by-side.",
    problem:
      "Small businesses and finance teams frequently hit rejections when submitting invoice files to the Zambia Revenue Authority because of TPIN formatting mistakes, invalid dates, or VAT calculation mismatches.",
    architecture:
      "Built as a client-side React and TypeScript validation workspace that parses CSV, JSON, and XML uploads directly in the browser, flags rule violations with side-by-side corrected output, and runs under automated test coverage.",
    impact:
      "Lets teams catch and fix TPIN, date, and VAT errors before official ZRA submission without installing desktop software or exposing drafts unnecessarily.",
    metrics: [
      { value: "CSV / JSON / XML", label: "Formats Checked" },
      { value: "Automated", label: "Test Coverage" },
    ],
    tech: ["React", "TypeScript", "Automated Tests", "ZRA Tax Validation"],
    liveUrl: "https://zra-smartx.vercel.app",
    githubUrl: LINKS.github,
  },
  {
    id: "smart-tower-monitoring",
    index: "02",
    title: "Smart Tower Monitoring Platform",
    category: "Software & AI",
    role: "Builder · INFRATEL & UNZA iHub Hackathon",
    status: "Hackathon Build",
    year: "2026",
    summary:
      "Telecom tower telemetry dashboard with live alerts, mapping, role-based access, and a Python service flagging fuel theft and equipment wear.",
    problem:
      "Operating distributed telecom towers creates costly blind spots around sudden fuel loss, unplanned downtime, and aging hardware across remote sites.",
    architecture:
      "Combines a React dashboard with interactive mapping, role-based access control, a Node.js API backed by PostgreSQL, and a Python anomaly-detection service flagging fuel theft and equipment wear in real time.",
    impact:
      "Demonstrated unified tower visibility, live operational alerting, and actionable anomaly flags during the INFRATEL and UNZA iHub Hackathon.",
    metrics: [
      { value: "Live Alerts", label: "Mapping & RBAC" },
      { value: "Python", label: "Anomaly Service" },
    ],
    tech: ["React", "Node.js", "PostgreSQL", "Python"],
    githubUrl: LINKS.github,
  },
  {
    id: "campus-eats",
    index: "03",
    title: "Campus Eats",
    category: "Software & AI",
    role: "Full-Stack Developer",
    status: "Web Application",
    year: "2026",
    summary:
      "Campus food-ordering platform featuring dedicated buyer, vendor, and runner dashboards with end-to-end order tracking.",
    problem:
      "On-campus dining relies on informal messaging and manual queues that slow down order handoffs between students, vendors, and delivery runners.",
    architecture:
      "Built with React, TypeScript, and Supabase using role-separated buyer, vendor, and runner views connected through synchronized order state transitions and live tracking.",
    impact:
      "Gives each participant a focused interface from order placement through vendor preparation and runner delivery confirmation.",
    metrics: [
      { value: "3 Roles", label: "Buyer · Vendor · Runner" },
      { value: "Live", label: "Order Tracking" },
    ],
    tech: ["React", "TypeScript", "Supabase", "Role-Based UX"],
    githubUrl: LINKS.github,
  },
  {
    id: "eco-sentinel",
    index: "04",
    title: "ECO-Sentinel",
    category: "Software & AI",
    role: "Builder · PachiPanda Challenge",
    status: "Top 50 Innovator",
    year: "2026",
    summary:
      "Conservation technology software solution recognized among the Top 50 Innovators in Zambia.",
    problem:
      "Local conservation teams need practical, accessible software tools to capture and act on environmental signals without relying on complex legacy systems.",
    architecture:
      "Structured as a lightweight web and data workflow focused on straightforward field reporting, clear data capture, and actionable status tracking.",
    impact:
      "Recognized among the Top 50 Innovators in Zambia in the PachiPanda Challenge.",
    metrics: [
      { value: "Top 50", label: "Zambia Innovator" },
      { value: "Conservation", label: "Tech Solution" },
    ],
    tech: ["Software Engineering", "Conservation Tech", "Data Systems", "Web App"],
    githubUrl: LINKS.github,
  },
  {
    id: "agri-extension",
    index: "05",
    title: "Agri-Extension Platform",
    category: "Software & AI",
    role: "Developer · Green Code Hackathon",
    status: "BongoHive Build",
    year: "2026",
    summary:
      "Software built at BongoHive's Green Code Hackathon to strengthen the field work of agricultural extension officers across Zambia.",
    problem:
      "Agricultural extension officers coordinate across dispersed farming communities where fragmented record-keeping slows down guidance and follow-up.",
    architecture:
      "Built with React, Node.js, and structured database storage to organize farmer outreach records and simplify field-level advisory workflows.",
    impact:
      "Delivered a working hackathon prototype aimed at streamlining agricultural extension support across Zambia.",
    metrics: [
      { value: "AgriTech", label: "Extension Support" },
      { value: "Zambia", label: "Field Workflows" },
    ],
    tech: ["React", "Node.js", "AgriTech", "Database Systems"],
    githubUrl: LINKS.github,
  },
  {
    id: "enterprise-lms",
    index: "06",
    title: "Enterprise LMS Strategy",
    category: "IT Systems",
    role: "IT & Communications Officer · Impact Hub Lusaka",
    status: "Deployed Internally",
    year: "2025",
    summary:
      "Internal Learning Management System designed, deployed, and documented to run cross-disciplinary training programs.",
    problem:
      "Impact Hub Lusaka required a reliable internal platform to manage cross-disciplinary training programs without manual overhead across cohorts and administrative reporting.",
    architecture:
      "Contributed to the design, deployment, testing, and user guide documentation of a full-stack LMS aligned with Impact Hub Lusaka's M365 and daily ICT environment.",
    impact:
      "Automated learner progress tracking for 500+ users, reducing administrative workflow by 60%.",
    metrics: [
      { value: "500+", label: "Active Users" },
      { value: "60%", label: "Admin Reduction" },
    ],
    tech: ["LMS Deployment", "User Guides", "M365 & Enterprise IT", "Testing"],
    githubUrl: LINKS.github,
  },
  {
    id: "asm-digital-system",
    index: "07",
    title: "ASM Digital System QA & Rollout",
    category: "IT Systems",
    role: "Program Support & Usability Tester · Impact Hub Lusaka",
    status: "UNDP & Ministry of Mines",
    year: "2026",
    summary:
      "Functional and usability testing, issue documentation, infrastructure setup, and stakeholder onboarding for the Artisanal and Small-scale Mining digital system.",
    problem:
      "Transitioning Artisanal and Small-scale Mining (ASM) workflows onto a shared digital platform requires careful usability validation and hands-on onboarding across diverse stakeholder groups.",
    architecture:
      "Executed structured functional and usability testing, logged reproducible defects for platform reliability, supported local infrastructure setup, and delivered clear navigation guidance.",
    impact:
      "Improved platform reliability and user experience in collaboration with UNDP and the Ministry of Mines and Minerals Development.",
    metrics: [
      { value: "UNDP", label: "& Ministry of Mines" },
      { value: "End-to-End", label: "Usability & Onboarding" },
    ],
    tech: [
      "Usability Testing",
      "QA Documentation",
      "Stakeholder Onboarding",
      "Infrastructure",
    ],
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
    detail:
      "GPA 3.8 · Awarded Oct 2026 · ZAQA Ref. CERT-2026-048641 (NQF Level 7). Coursework: Data Structures & Algorithms (A+), Artificial Intelligence (A), Network Security & Cryptology (A), Enterprise Networking (A).",
  },
  {
    institution: "ICTAZ",
    title: "Licentiate Member",
    type: "Professional Body",
    detail:
      "Information and Communications Technology Association of Zambia · No. LI003717 (Nov 2026).",
  },
  {
    institution: "Amazon",
    title: "Amazon Junior Software Developer",
    type: "Professional Certificate",
    detail:
      "Software engineering fundamentals, application development, and structured testing.",
  },
  {
    institution: "Microsoft",
    title: "IT Support Specialist",
    type: "Professional Certificate",
    detail:
      "6-course certificate covering secure networking, data backup, cybersecurity, and troubleshooting (Dec 2025).",
  },
  {
    institution: "Cisco Learning & Certifications",
    title: "Security Operations Center (SOC)",
    type: "Course Certificate",
    detail:
      "Threat detection, incident triage, and security operations fundamentals (Oct 2025).",
  },
  {
    institution: "Johns Hopkins University",
    title: "HTML, CSS & JavaScript for Web Developers",
    type: "Course Certificate",
    detail:
      "Responsive front-end engineering and interactive web applications (Aug 2025).",
  },
  {
    institution: "Adobe",
    title: "Adobe Graphic Designer",
    type: "Professional Certificate",
    detail:
      "Visual identity systems, layout craft, and digital communications (Sep 2025).",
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
      "Mentoring young innovators building Cleanlink Zambia—a global finalist environmental tech initiative.",
  },
  {
    title: "Smart Solar Edu-hubs",
    organization: "Youthteammup",
    description:
      "Supporting digital solutions for sustainable education hubs under Youthteammup.",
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
      "JavaScript / TypeScript",
      "React / Next.js",
      "Vue.js",
      "Node.js",
      "Python",
      "PostgreSQL & Supabase",
      "HTML5 / CSS3",
      "Functional & Usability Testing",
      "Data Structures & AI",
    ],
  },
  {
    index: "02",
    title: "IT Infrastructure & Networking",
    skills: [
      "Windows / Linux / macOS",
      "LAN / WAN & Wi-Fi",
      "Firewall & Connectivity",
      "Workstation Deployment",
      "Hardware & Peripherals",
      "ICT Equipment Tracking",
    ],
  },
  {
    index: "03",
    title: "Cybersecurity & Service Ops",
    skills: [
      "User Access Controls",
      "Patching & Virus Scanning",
      "Backup & Disaster Recovery",
      "Network Security & Cryptology",
      "Security Operations (SOC)",
      "Technical Documentation",
    ],
  },
  {
    index: "04",
    title: "Design & Product UX",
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
      "In collaboration with UNDP and the Ministry of Mines and Minerals Development. Conducted usability testing, documented platform issues, and guided stakeholder onboarding.",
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
