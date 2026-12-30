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
  motto: "Just code yourself one day at a time.",
  email: "sakalajrchikoma@gmail.com",
  phone: "+260 974 039 280",
  phoneHref: "tel:+260974039280",
  github: LINKS.github,
  behance: LINKS.behance,
  behanceLabel: LINKS.behanceLabel,
  linkedin: LINKS.linkedin,
  website: LINKS.website,
  summary:
    "Computing graduate (Merit, GPA 3.8) building web and database-backed software, mining and data tools, enterprise IT systems, and visual design for real-world challenges across Zambia.",
} as const;

export interface MetricItem {
  value: string;
  label: string;
}

export const HERO_METRICS: MetricItem[] = [
  { value: "5 Live", label: "Deployed Web Apps" },
  { value: "2+ Yrs", label: "Enterprise IT & Web" },
  { value: "500+", label: "LMS Users" },
  { value: "1M+", label: "Content Reach" },
];

export const STORY = {
  headline: "From visual craft to systems built for Zambia.",
  paragraphs: [
    "I started out designing brand identities through Zion Visuals and building public web pages and civic campaigns at Law Bridge Zambia. That early mix of design and web development taught me a simple rule: technology only matters when ordinary people can actually understand and use it.",
    "While completing my BSc in Computing (Merit, GPA 3.8) at Cavendish University—focusing on data structures, artificial intelligence, enterprise networking, and network security—I stepped into frontline IT operations. I supported campus infrastructure at the UN Youth Chapter, helped deploy an internal LMS for 500+ learners at Impact Hub Lusaka, tested the ASM Digital System alongside UNDP and the Ministry of Mines and Minerals Development, and handled Tier 1–2 enterprise support, networking, and security operations at Quest Financial Services.",
    "Today, those disciplines converge in software built for real bottlenecks on the ground: drill-hole validation, offline mining safety inspections, CSV data-quality profiling, ZRA invoice pre-submission checks, telecom tower telemetry, and climate-resilient agriculture—paired with clean visual communication on Behance.",
  ],
  ledger: [
    { label: "Base", value: "Lusaka, Zambia (Open nationwide)" },
    { label: "Discipline", value: "Software · Data · Security · Design" },
    { label: "Degree", value: "BSc Computing · Merit (3.8 GPA)" },
    { label: "ZAQA Ref", value: "CERT-2026-048641 (NQF Level 7)" },
    { label: "Registry", value: "ICTAZ Licentiate · LI003717" },
  ],
} as const;

export const WORK_CATEGORIES = [
  "All",
  "Mining & Data",
  "Web & AI",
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
  highlights: string[];
  snippet?: {
    label: string;
    code: string;
  };
  metrics: MetricItem[];
  tech: string[];
  repoName?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "drillhole-explorer",
    index: "01",
    title: "Drillhole Explorer",
    category: "Mining & Data",
    role: "Mining & Data Tool · Local-First Browser App",
    status: "Live App",
    year: "2026",
    summary:
      "Validates mineral exploration drill-hole files (collar, survey, assay), plots each borehole's true 3D path underground, and flags significant copper intercepts.",
    problem:
      "Drilling is expensive, and results arrive as three separate tables: collar, survey, and assay. A single typing mistake can place copper intercepts in the wrong coordinates.",
    architecture:
      "Pure browser-side architecture split between src/csv.js for strict CSV parsing and src/drillhole.js for validation, minimum-curvature desurveying, and intercept calculations—rendered directly as SVG plan and section views coloured by copper grade.",
    impact:
      "Catches overlapping samples, gaps, impossible angles/grades, and orphan holes before anyone interprets the dataset—with zero files leaving the user's browser.",
    highlights: [
      "Calculates true borehole trajectories using the minimum curvature method.",
      "Flags overlapping intervals, sampling gaps, impossible angles/grades, and orphan hole IDs.",
      "Preserves blank assay grades strictly as missing—never coerced to zero.",
      "Parses user CSV files completely in-browser with zero server upload.",
    ],
    metrics: [
      { value: "3 Tables", label: "Collar · Survey · Assay" },
      { value: "SVG", label: "Plan & Section Views" },
    ],
    tech: ["JavaScript", "SVG", "Minimum Curvature", "Local-First CSV"],
    repoName: "drillhole-explorer",
    githubUrl: "https://github.com/Chikothe3rd/drillhole-explorer",
    liveUrl: "https://drillhole-explorer-chikoma.vercel.app",
  },
  {
    id: "asm-safety-register",
    index: "02",
    title: "ASM Safety Register",
    category: "Mining & Data",
    role: "Offline-First Inspection App · Mining Safety",
    status: "Live Offline PWA",
    year: "2026",
    summary:
      "Offline-capable safety inspection tool for artisanal and small-scale mining sites that scores urgency and surfaces which site to revisit first.",
    problem:
      "Small mining sites often have weak or zero phone signal, so cloud-only inspection apps fail in the field—and plain logs never clarify which site carries the highest immediate risk.",
    architecture:
      "Zero-dependency offline PWA built across src/risk.js (checklist, weighted scoring, CSV export), src/app.js (local persistence and UI), and sw.js (service worker caching).",
    impact:
      "Inspectors record checks with no signal, sort sites immediately by urgency (Low, Medium, High, Stop work), track follow-up dates, and export straight to Excel CSV.",
    highlights: [
      "Works offline after first visit via a custom service worker (sw.js) for zero-signal mining sites.",
      "Enforces 3 critical hard-stop hazards (ground support, fresh air, no child labour) that trigger Stop Work regardless of average score.",
      "Sorts inspected sites by urgency (Low, Medium, High, Stop work) with follow-up dates and Excel CSV export.",
    ],
    metrics: [
      { value: "9 Checks", label: "3 Critical Hard-Stops" },
      { value: "Offline", label: "Service Worker PWA" },
    ],
    tech: ["JavaScript", "Service Worker", "Offline-First", "CSV Export"],
    repoName: "asm-safety-register",
    githubUrl: "https://github.com/Chikothe3rd/asm-safety-register",
    liveUrl: "https://asm-safety-register-chikoma.vercel.app",
  },
  {
    id: "data-quality-api",
    index: "03",
    title: "Data Quality API",
    category: "Mining & Data",
    role: "Python & FastAPI Service · Web UI + JSON API",
    status: "Live API + UI",
    year: "2026",
    summary:
      "Profiles CSV datasets for missing values, duplicates, malformed rows, type mismatches, casing drift, and outliers via browser UI or REST API.",
    problem:
      "Analysis and AI models are only as dependable as the data behind them. Missing tokens, duplicates, casing inconsistencies, and bad rows hide easily inside large CSV files.",
    architecture:
      "Clean separation between profiler.py (pure Python standard-library analysis engine) and main.py (FastAPI web UI, streaming upload guard, and auto-generated OpenAPI docs at /docs).",
    impact:
      "Lets both people and automated pipelines audit raw CSV uploads quickly before ingesting them into reporting or ML workflows.",
    highlights: [
      "Uses median-based outlier detection so extreme values cannot skew the mean and hide.",
      "Enforces a streaming 2 MB upload limit counted as bytes arrive to protect memory.",
      "Keeps profiler.py strictly on Python's standard library, decoupled from the FastAPI transport layer.",
      "Flags NA/null/- blanks, duplicate rows, bad column counts, wrong types, and casing drift (Lusaka vs lusaka).",
    ],
    snippet: {
      label: "Test live /api/profile endpoint",
      code: 'curl -X POST https://data-quality-api-chikoma.vercel.app/api/profile -H "Content-Type: text/csv" --data-binary @data.csv',
    },
    metrics: [
      { value: "2 MB", label: "Streaming Guard" },
      { value: "JSON + UI", label: "FastAPI + /docs" },
    ],
    tech: ["Python", "FastAPI", "Stdlib Profiler", "REST API"],
    repoName: "data-quality-api",
    githubUrl: "https://github.com/Chikothe3rd/data-quality-api",
    liveUrl: "https://data-quality-api-chikoma.vercel.app",
  },
  {
    id: "smart-invoice-validator",
    index: "04",
    title: "Smart Invoice & Tax Validator (ZRA-SMARTX)",
    category: "Web & AI",
    role: "Compliance UX & Full-Stack · Automated Tests",
    status: "Live App · Tested",
    year: "2026",
    summary:
      "Local-first pre-submission trust layer that validates CSV, JSON, and XML invoices for ZRA TPIN, date, and VAT rules with deterministic auto-fixes.",
    problem:
      "SMEs and accountants face high rejection rates on Zambia Revenue Authority submissions caused by minor formatting errors and cryptic portal error messages.",
    architecture:
      "Client-side React and TypeScript validator that parses XML, JSON, and CSV bundles in the browser, flags TPIN, date, and VAT violations, and pairs deterministic auto-fixes with transparent accept/reject review.",
    impact:
      "Turns tax pre-submission into a fast, educational workflow that catches filing mistakes before they hit the government portal.",
    highlights: [
      "Validates XML, JSON, and CSV invoice bundles locally before ZRA submission.",
      "Shows each deterministic auto-fix side-by-side with explicit accept/reject controls.",
      "Covered by automated tests to verify TPIN, date, and VAT validation rules.",
    ],
    metrics: [
      { value: "XML / JSON / CSV", label: "Pre-Submission" },
      { value: "Automated", label: "Test Coverage" },
    ],
    tech: ["React", "TypeScript", "Automated Tests", "ZRA Compliance"],
    repoName: "ZRA-SMARTX",
    githubUrl: "https://github.com/Chikothe3rd/ZRA-SMARTX",
    liveUrl: "https://zra-smartx.vercel.app",
  },
  {
    id: "amani-yield",
    index: "05",
    title: "AmaniYield",
    category: "Web & AI",
    role: "AgriTech & Climate Resilience Platform",
    status: "Live App",
    year: "2026",
    summary:
      "Climate intelligence and fair market-access marketplace pairing AI yield predictions with low-bandwidth accessibility for small-scale farmers.",
    problem:
      "Small-scale farmers often lack timely market-price visibility and face poor connectivity, making heavy image-first agricultural apps unusable in rural areas.",
    architecture:
      "Accessibility-first TypeScript web platform combining AI-driven yield outlooks, fair-pricing visibility, and lightweight layouts tailored for low-connectivity mobile usage.",
    impact:
      "Bridges climate intelligence, fair market access, and structured field data collection across both modern smartphones and constrained connections.",
    highlights: [
      "Designed for low-connectivity rural environments across smartphones and basic devices.",
      "Connects AI-assisted yield outlooks with transparent market pricing to cut middleman opacity.",
      "Supports structured field data collection for NGO and agricultural program coordination.",
    ],
    metrics: [
      { value: "AI Yield", label: "Climate Intelligence" },
      { value: "Low-Data", label: "Accessible UX" },
    ],
    tech: ["TypeScript", "AI Yield Models", "AgriTech", "Accessible UX"],
    repoName: "AmaniYield-",
    githubUrl: "https://github.com/Chikothe3rd/AmaniYield-",
    liveUrl: "https://amani-yield.vercel.app",
  },
  {
    id: "smart-tower-monitoring",
    index: "06",
    title: "Smart Tower Monitoring (InfraTowerUIP)",
    category: "Web & AI",
    role: "Enterprise NOC Dashboard · INFRATEL & UNZA iHub",
    status: "INFRATEL Hackathon",
    year: "2026",
    summary:
      "Single-pane-of-glass telecom tower dashboard unifying live alerts, mapping, RBAC, SLA impact, and Python anomaly flags for fuel theft and wear.",
    problem:
      "NOC operators suffer from alert fatigue when generator events, door sensors, and temperature spikes arrive across fragmented monitoring tools without SLA context.",
    architecture:
      "Full-stack platform combining a React NOC interface, Node.js API, PostgreSQL storage, role-based access control, interactive mapping, and a Python anomaly-detection service.",
    impact:
      "Translates noisy tower telemetry into clear priorities showing what failed, why it matters commercially, and what action to take next.",
    highlights: [
      "Human-centered NOC workflow built to eliminate alert fatigue across power, security, and commercial feeds.",
      "Python anomaly service flags fuel theft and equipment wear patterns before costly outages.",
      "Links technical tower incidents directly to commercial SLA visibility.",
    ],
    metrics: [
      { value: "Live Alerts", label: "Mapping & RBAC" },
      { value: "Python", label: "Fuel & Wear Flags" },
    ],
    tech: ["React", "Node.js", "PostgreSQL", "Python"],
    repoName: "InfraTowerUIP",
    githubUrl: "https://github.com/Chikothe3rd/InfraTowerUIP",
  },
  {
    id: "campus-eats",
    index: "07",
    title: "CUZ Campus Eats",
    category: "Web & AI",
    role: "Campus Commerce System · Cavendish University",
    status: "Full-Stack App",
    year: "2026",
    summary:
      "Campus food-ordering web system with separate buyer, vendor, and runner dashboards and delivery tracking across cafeteria and student vendors.",
    problem:
      "Campus food ordering depends on informal messages and manual queues that slow down handoffs between students, vendors, and delivery runners.",
    architecture:
      "TypeScript and React application with dedicated role-separated views connected via synchronized order states and live delivery tracking.",
    impact:
      "Gives students, cafeteria vendors, and student runners focused dashboards from menu browse to confirmed drop-off.",
    highlights: [
      "Role-separated interfaces for students (buyers), campus vendors, and delivery runners.",
      "Live order state transitions from menu browsing through preparation and drop-off.",
    ],
    metrics: [
      { value: "3 Dashboards", label: "Buyer · Vendor · Runner" },
      { value: "Live", label: "Order Tracking" },
    ],
    tech: ["React", "TypeScript", "Supabase", "Role-Based UX"],
    repoName: "Cuz-Campus-Eats",
    githubUrl: "https://github.com/Chikothe3rd/Cuz-Campus-Eats",
  },
  {
    id: "law-bridge-portal",
    index: "08",
    title: "Law Bridge Zambia Portal",
    category: "Web & AI",
    role: "Web Developer & UX · Legal Services Intake",
    status: "Shipped Portal",
    year: "2024",
    summary:
      "Lightweight legal services portal and structured case-intake workflow replacing unstructured email/phone triage with accessible public onboarding.",
    problem:
      "Citizens seeking legal help often face dense jargon on traditional sites, while internal staff lose time triaging unstructured emails and phone calls.",
    architecture:
      "Lightweight HTML/CSS/JS frontend paired with a structured PHP and MySQL backend for fast loading and straightforward staff intake triage.",
    impact:
      "Simplified public legal inquiry submission and organized prospective case details for internal review.",
    highlights: [
      "Plain-language client intake flow designed to lower friction for citizens in high-stress legal situations.",
      "Lightweight HTML/CSS/JS frontend paired with PHP and MySQL for fast loading and reliable staff triage.",
    ],
    metrics: [
      { value: "Structured", label: "Case Intake" },
      { value: "PHP / MySQL", label: "Lightweight Web" },
    ],
    tech: ["HTML / CSS / JS", "PHP", "MySQL", "Intake UX"],
    repoName: "Law-Bridge-Zambia",
    githubUrl: "https://github.com/Chikothe3rd/Law-Bridge-Zambia",
  },
  {
    id: "enterprise-lms",
    index: "09",
    title: "Enterprise LMS Strategy",
    category: "IT Systems",
    role: "IT & Communications Officer · Impact Hub Lusaka",
    status: "Deployed Internally",
    year: "2025",
    summary:
      "Internal Learning Management System designed, deployed, and documented to run cross-disciplinary training programs.",
    problem:
      "Impact Hub Lusaka required a reliable internal platform to manage cross-disciplinary training programs without manual overhead across cohorts and reporting.",
    architecture:
      "Contributed to design, deployment, testing, and user guide documentation aligned with Impact Hub Lusaka's M365 and daily ICT operations.",
    impact:
      "Automated learner progress tracking for 500+ users, reducing administrative workflow by 60%.",
    highlights: [
      "Automated learner progress tracking for 500+ users across cross-disciplinary cohorts.",
      "Reduced administrative workflow by 60% alongside practical technical user guides.",
    ],
    metrics: [
      { value: "500+", label: "Active Users" },
      { value: "60%", label: "Admin Reduction" },
    ],
    tech: ["LMS Deployment", "User Guides", "M365 & Enterprise IT", "Testing"],
  },
  {
    id: "asm-digital-system",
    index: "10",
    title: "ASM Digital System QA & Rollout",
    category: "IT Systems",
    role: "Program Support & Usability Tester · Impact Hub Lusaka",
    status: "UNDP & Ministry of Mines",
    year: "2026",
    summary:
      "Functional and usability testing, issue documentation, infrastructure setup, and stakeholder onboarding for the ASM digital platform.",
    problem:
      "Transitioning Artisanal and Small-scale Mining workflows onto a shared digital platform requires careful usability validation and hands-on stakeholder onboarding.",
    architecture:
      "Executed structured functional and usability testing, logged reproducible defects, supported infrastructure setup, and guided end-user navigation.",
    impact:
      "Improved platform reliability and user experience in collaboration with UNDP and the Ministry of Mines and Minerals Development.",
    highlights: [
      "Identified and documented usability bottlenecks to strengthen platform reliability.",
      "Guided stakeholders on technical navigation and local infrastructure readiness.",
    ],
    metrics: [
      { value: "UNDP", label: "& Ministry of Mines" },
      { value: "End-to-End", label: "QA & Onboarding" },
    ],
    tech: [
      "Usability Testing",
      "QA Documentation",
      "Onboarding",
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

export interface HonorItem {
  title: string;
  organization: string;
  description: string;
}

export const HONORS_AND_COMMUNITY: HonorItem[] = [
  {
    title: "PachiPanda Challenge — Top 50 Innovator",
    organization: "ECO-Sentinel",
    description:
      "Built ECO-Sentinel, a conservation technology software solution recognized among the Top 50 Innovators in Zambia.",
  },
  {
    title: "Green Code Hackathon",
    organization: "BongoHive",
    description:
      "Built software to strengthen the daily work of agricultural extension officers in Zambia.",
  },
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
      "Python / FastAPI",
      "PostgreSQL & Supabase",
      "HTML5 / CSS3 / SVG",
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
