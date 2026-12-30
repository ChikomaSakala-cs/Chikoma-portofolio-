import { LINKS, MetricItem } from "./profile";

export const WORK_CATEGORIES = [
  "All",
  "Software Engineering",
  "AI & Innovation",
  "IT Systems",
  "Graphic Design",
] as const;

export type WorkCategory = (typeof WORK_CATEGORIES)[number];

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  category: Exclude<WorkCategory, "All" | "Graphic Design">;
  role: string;
  contribution: string;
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
  previewSrc?: string;
  previewAlt?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "smart-invoice-validator",
    index: "01",
    title: "Smart Invoice & Tax Validator (ZRA-SMARTX)",
    category: "Software Engineering",
    role: "Developer & Compliance UX",
    contribution:
      "Designed and built the browser validation UI, XML/JSON/CSV parsers, deterministic auto-fix workflow, and automated test suite.",
    status: "Live App · Tested",
    year: "2026",
    summary:
      "Local-first pre-submission tool that validates CSV, JSON, and XML invoices for ZRA TPIN, date, and VAT errors and displays corrections side-by-side.",
    problem:
      "SMEs and accountants frequently encounter rejections on Zambia Revenue Authority submissions caused by minor formatting issues—TPIN length, date formats, or VAT calculation mismatches—with unhelpful portal error messages.",
    architecture:
      "Client-side React and TypeScript workspace parsing XML, JSON, and CSV invoice bundles directly in the browser, applying deterministic validation rules and transparent side-by-side auto-fix review under automated test coverage.",
    impact:
      "Gives business users a transparent pre-submission trust layer to inspect, accept or reject fixes, and catch errors before filing with ZRA.",
    highlights: [
      "Validates XML, JSON, and CSV invoice bundles locally in the browser.",
      "Displays deterministic auto-fixes side-by-side with accept/reject controls.",
      "Covered by automated tests verifying TPIN, date, and VAT validation rules.",
    ],
    metrics: [
      { value: "XML / JSON / CSV", label: "Formats Checked" },
      { value: "Automated", label: "Test Coverage" },
    ],
    tech: ["React", "TypeScript", "Automated Tests", "ZRA Compliance"],
    repoName: "ZRA-SMARTX",
    githubUrl: "https://github.com/Chikothe3rd/ZRA-SMARTX",
    liveUrl: "https://zra-smartx.vercel.app",
    previewSrc: "/projects/zra-smartx.svg",
    previewAlt: "Schematic preview of Smart Invoice & Tax Validator side-by-side review interface",
  },
  {
    id: "drillhole-explorer",
    index: "02",
    title: "Drillhole Explorer",
    category: "Software Engineering",
    role: "Creator & Developer",
    contribution:
      "Built the local-first CSV parser, data-quality validation rules, minimum-curvature desurveying logic, intercept calculator, and SVG views.",
    status: "Live App",
    year: "2026",
    summary:
      "Browser tool for mineral exploration data that validates collar, survey, and assay files, plots true borehole paths, and lists copper intercepts.",
    problem:
      "Exploration drilling arrives across three separate tables—collar, survey, and assay. A single typing error can place copper grades at the wrong underground coordinates.",
    architecture:
      "Pure browser-side JavaScript split between src/csv.js (strict parsing preserving blank grades as missing) and src/drillhole.js (validation, minimum-curvature trajectory math, and cut-off intercept listing) rendered as SVG plan and section views.",
    impact:
      "Catches overlapping samples, gaps, impossible angles/grades, and orphan hole IDs before interpretation—without uploading sensitive CSV data to any server.",
    highlights: [
      "Calculates true borehole paths using the minimum curvature method.",
      "Flags overlaps, sampling gaps, bad depths/angles, and orphan hole IDs.",
      "Preserves blank assay grades strictly as missing—never coerced to zero.",
      "Parses CSV files 100% in-browser with zero server upload.",
    ],
    metrics: [
      { value: "3 Tables", label: "Collar · Survey · Assay" },
      { value: "SVG", label: "Plan & Section Views" },
    ],
    tech: ["JavaScript", "SVG", "Minimum Curvature", "Local-First CSV"],
    repoName: "drillhole-explorer",
    githubUrl: "https://github.com/Chikothe3rd/drillhole-explorer",
    liveUrl: "https://drillhole-explorer-chikoma.vercel.app",
    previewSrc: "/projects/drillhole-explorer.svg",
    previewAlt: "Schematic preview of Drillhole Explorer plan and section borehole trajectories",
  },
  {
    id: "asm-safety-register",
    index: "03",
    title: "ASM Safety Register",
    category: "Software Engineering",
    role: "Creator & Developer",
    contribution:
      "Implemented the offline service worker, weighted risk-scoring engine with critical hard-stop hazards, local record persistence, and CSV export.",
    status: "Live Offline PWA",
    year: "2026",
    summary:
      "Offline-first safety inspection app for artisanal and small-scale mining sites that scores site risk and highlights which site to revisit first.",
    problem:
      "Many small mining sites have weak or no phone signal, causing online-only inspection apps to fail where safety checks matter most.",
    architecture:
      "Zero-dependency Progressive Web App split into src/risk.js (9-check rubric, scoring, CSV export), src/app.js (local persistence and urgency sorting), and sw.js (offline service worker caching).",
    impact:
      "Enables field inspectors to complete checks offline, surface urgent Stop-work hazards without averages hiding them, schedule follow-ups, and export Excel-ready CSVs.",
    highlights: [
      "Works offline after the first visit via a custom service worker (sw.js).",
      "Enforces 3 critical hard-stop hazards (ground support, fresh air, no child labour).",
      "Ranks sites Low, Medium, High, or Stop work with follow-up dates and CSV export.",
    ],
    metrics: [
      { value: "9 Checks", label: "3 Critical Hard-Stops" },
      { value: "Offline", label: "Service Worker PWA" },
    ],
    tech: ["JavaScript", "Service Worker", "Offline-First", "CSV Export"],
    repoName: "asm-safety-register",
    githubUrl: "https://github.com/Chikothe3rd/asm-safety-register",
    liveUrl: "https://asm-safety-register-chikoma.vercel.app",
    previewSrc: "/projects/asm-safety.svg",
    previewAlt: "Schematic preview of ASM Safety Register offline inspection risk board",
  },
  {
    id: "data-quality-api",
    index: "04",
    title: "Data Quality API",
    category: "Software Engineering",
    role: "Backend & Web Developer",
    contribution:
      "Engineered the standalone Python stdlib profiler, FastAPI transport layer, streaming upload guard, web UI, and OpenAPI endpoint.",
    status: "Live API + UI",
    year: "2026",
    summary:
      "Python and FastAPI service that profiles CSV files for missing values, duplicates, malformed rows, type mismatches, casing drift, and outliers.",
    problem:
      "Reports and AI models are only as reliable as their source tables, yet missing tokens, duplicates, casing inconsistencies, and bad rows hide easily in large CSV files.",
    architecture:
      "Decoupled architecture separating profiler.py (pure Python standard-library analysis engine) from main.py (FastAPI web UI, streaming 2 MB limit, and /docs Swagger documentation).",
    impact:
      "Gives both human analysts and automated pipelines an instant JSON or browser-based CSV audit before loading data into analytics or ML workflows.",
    highlights: [
      "Uses median-based outlier detection so extreme values cannot skew the average.",
      "Counts uploads as bytes arrive to enforce a streaming 2 MB memory guard.",
      "Keeps profiler.py strictly on Python's stdlib for easy testing and reuse.",
      "Detects NA/null/- blanks, duplicates, bad column counts, wrong types, and casing drift.",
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
    previewSrc: "/projects/data-quality.svg",
    previewAlt: "Schematic preview of Data Quality API CSV profiler and response flow",
  },
  {
    id: "campus-eats",
    index: "05",
    title: "Campus Eats (CUZ Campus Eats)",
    category: "Software Engineering",
    role: "Full-Stack Developer",
    contribution:
      "Built the role-separated buyer, vendor, and runner dashboards, menu browsing flows, and order state tracking using React, TypeScript, and Supabase.",
    status: "Full-Stack App",
    year: "2026",
    summary:
      "Campus food-ordering web application for Cavendish University with separate buyer, vendor, and runner dashboards and order tracking.",
    problem:
      "Campus food ordering often relies on informal messaging and manual queues that slow down handoffs between students, vendors, and runners.",
    architecture:
      "React and TypeScript frontend backed by Supabase, providing role-scoped interfaces across menu browsing, vendor preparation, and runner delivery confirmation.",
    impact:
      "Streamlines campus dining coordination by giving students, cafeteria vendors, and student runners each a clear view of live order status.",
    highlights: [
      "Role-separated dashboards for buyers (students/staff), vendors, and runners.",
      "Synchronized order state tracking across placement, prep, and delivery.",
    ],
    metrics: [
      { value: "3 Roles", label: "Buyer · Vendor · Runner" },
      { value: "Live", label: "Order Tracking" },
    ],
    tech: ["React", "TypeScript", "Supabase", "Role-Based UX"],
    repoName: "Cuz-Campus-Eats",
    githubUrl: "https://github.com/Chikothe3rd/Cuz-Campus-Eats",
  },
  {
    id: "law-bridge-portal",
    index: "06",
    title: "Law Bridge Zambia Web Portal",
    category: "Software Engineering",
    role: "Web Developer & Graphic Designer (Volunteer)",
    contribution:
      "Developed and maintained organizational web pages, gathered team requirements, fixed usability/performance bugs, and produced digital campaign graphics.",
    status: "Shipped Portal",
    year: "2023–2024",
    summary:
      "Lightweight legal services portal and structured inquiry intake workflow built to modernize client onboarding for a legal organization.",
    problem:
      "Traditional legal websites overwhelm visitors with jargon while staff spend time sorting unstructured emails and phone calls.",
    architecture:
      "Lightweight HTML/CSS/JavaScript frontend paired with PHP and MySQL for fast loading, clean mobile layouts, and structured intake triage.",
    impact:
      "Simplified public access to legal resources and supported communications campaigns reaching 1M+ digital views.",
    highlights: [
      "Plain-language intake layout lowering friction for public visitors.",
      "Lightweight HTML/CSS/JS + PHP/MySQL stack tested for usability and performance.",
    ],
    metrics: [
      { value: "Structured", label: "Case Intake" },
      { value: "1M+", label: "Campaign Reach" },
    ],
    tech: ["HTML / CSS / JS", "PHP", "MySQL", "Intake UX"],
    repoName: "Law-Bridge-Zambia",
    githubUrl: "https://github.com/Chikothe3rd/Law-Bridge-Zambia",
  },
  {
    id: "smart-tower-monitoring",
    index: "07",
    title: "Smart Tower Monitoring Platform (InfraTowerUIP)",
    category: "AI & Innovation",
    role: "Builder · INFRATEL & UNZA iHub Hackathon",
    contribution:
      "Designed the enterprise NOC dashboard UX, alert prioritization layout, mapping/RBAC structure, and anomaly-flagging integration concept.",
    status: "Hackathon Build",
    year: "2026",
    summary:
      "Telecom tower dashboard with live alerts, mapping, role-based access, and a Python service flagging fuel theft and equipment wear.",
    problem:
      "NOC operators face severe alert fatigue when generator events, door sensors, and temperature spikes arrive simultaneously across disconnected tools without SLA visibility.",
    architecture:
      "Full-stack React, Node.js, PostgreSQL, and Python architecture structured as a single-pane-of-glass dashboard linking live alerts and anomaly flags to SLA impact.",
    impact:
      "Demonstrated a clearer operator workflow focused on what happened, why it matters commercially, and what action to prioritize next.",
    highlights: [
      "Human-centered NOC layout reducing alert noise across power, security, and commercial feeds.",
      "Python anomaly service flags fuel theft and equipment wear patterns.",
      "Connects technical outages directly to SLA visibility.",
    ],
    metrics: [
      { value: "Live Alerts", label: "Mapping & RBAC" },
      { value: "Python", label: "Anomaly Service" },
    ],
    tech: ["React", "Node.js", "PostgreSQL", "Python"],
    repoName: "InfraTowerUIP",
    githubUrl: "https://github.com/Chikothe3rd/InfraTowerUIP",
    previewSrc: "/projects/infratower.svg",
    previewAlt: "Schematic preview of Smart Tower Monitoring NOC dashboard and anomaly flags",
  },
  {
    id: "amani-yield",
    index: "08",
    title: "AmaniYield",
    category: "AI & Innovation",
    role: "Product Designer & Developer",
    contribution:
      "Architected the accessibility-first climate and AgriTech marketplace concept and built the live TypeScript web prototype.",
    status: "Live Prototype",
    year: "2026",
    summary:
      "Climate resilience and AgriTech marketplace concept pairing AI yield predictions with low-bandwidth accessibility for small-scale farmers.",
    problem:
      "Small-scale farmers often face poor connectivity and limited market-price visibility, making heavy image-first apps impractical in rural settings.",
    architecture:
      "Lightweight TypeScript web experience designed around clear typography, low data overhead, AI yield outlook concepts, and transparent pricing.",
    impact:
      "Explores how practical, accessible software can bridge climate intelligence and fairer agricultural market access.",
    highlights: [
      "Designed for low-connectivity environments across varied mobile devices.",
      "Pairs AI-assisted yield outlooks with transparent market pricing concepts.",
    ],
    metrics: [
      { value: "AgriTech", label: "Climate Resilience" },
      { value: "Low-Data", label: "Accessible UX" },
    ],
    tech: ["TypeScript", "AI Yield Concepts", "AgriTech", "Accessible UX"],
    repoName: "AmaniYield-",
    githubUrl: "https://github.com/Chikothe3rd/AmaniYield-",
    liveUrl: "https://amani-yield.vercel.app",
  },
  {
    id: "eco-sentinel",
    index: "09",
    title: "ECO-Sentinel",
    category: "AI & Innovation",
    role: "Builder · PachiPanda Challenge",
    contribution:
      "Conceived and built the conservation technology software solution submitted to the PachiPanda Challenge.",
    status: "Top 50 Innovator",
    year: "2026",
    summary:
      "Conservation technology software solution recognized among the Top 50 Innovators in Zambia in the PachiPanda Challenge.",
    problem:
      "Conservation efforts need accessible digital tools to help teams record, monitor, and respond to environmental signals quickly.",
    architecture:
      "Lightweight web and data workflow oriented around straightforward reporting and practical environmental monitoring.",
    impact:
      "Named among the Top 50 Innovators in Zambia in the PachiPanda Challenge.",
    highlights: [
      "Built specifically for Zambia's conservation and environmental context.",
      "Selected as a Top 50 Innovator in the PachiPanda Challenge.",
    ],
    metrics: [
      { value: "Top 50", label: "Zambia Innovator" },
      { value: "EcoTech", label: "Conservation Tool" },
    ],
    tech: ["Software Engineering", "Conservation Tech", "Data Systems"],
  },
  {
    id: "agri-extension",
    index: "10",
    title: "Agri-Extension Platform",
    category: "AI & Innovation",
    role: "Developer · Green Code Hackathon",
    contribution:
      "Built the hackathon software prototype aimed at supporting agricultural extension officers in Zambia.",
    status: "BongoHive Hackathon",
    year: "2026",
    summary:
      "Hackathon software built at BongoHive's Green Code Hackathon to strengthen the work of agricultural extension officers in Zambia.",
    problem:
      "Extension officers serve dispersed farming communities where fragmented record-keeping slows down advisory support and follow-up.",
    architecture:
      "Structured web and database prototype designed to organize farmer outreach records and simplify field advisory workflows.",
    impact:
      "Delivered a practical prototype addressing frontline agricultural extension needs during BongoHive's Green Code Hackathon.",
    highlights: [
      "Focused on practical workflows for Zambian agricultural extension officers.",
      "Built collaboratively under BongoHive's Green Code Hackathon.",
    ],
    metrics: [
      { value: "AgriTech", label: "Extension Support" },
      { value: "BongoHive", label: "Green Code Build" },
    ],
    tech: ["Web Development", "Database Design", "AgriTech"],
  },
  {
    id: "enterprise-lms",
    index: "11",
    title: "Enterprise LMS Strategy",
    category: "IT Systems",
    role: "IT & Communications Officer · Impact Hub Lusaka",
    contribution:
      "Contributed to the design, deployment, and testing of the internal LMS and authored user guides and technical documentation.",
    status: "Deployed Internally",
    year: "2025",
    summary:
      "Internal Learning Management System supporting cross-disciplinary training programs, automated progress tracking, and end-user onboarding.",
    problem:
      "Impact Hub Lusaka needed a structured internal platform to coordinate training programs without heavy manual administrative overhead.",
    architecture:
      "Deployed and tested within Impact Hub Lusaka's daily ICT and enterprise tool environment, paired with clear onboarding guides for staff and learners.",
    impact:
      "Supported 500+ users and reduced administrative workflow by 60%.",
    highlights: [
      "Contributed across LMS design, deployment, functional testing, and documentation.",
      "Supported daily desktop and end-user ICT operations alongside rollout.",
    ],
    metrics: [
      { value: "500+", label: "Active Users" },
      { value: "60%", label: "Admin Reduction" },
    ],
    tech: ["LMS Deployment", "Technical Docs", "Enterprise IT", "Testing"],
  },
  {
    id: "asm-digital-system",
    index: "12",
    title: "ASM Digital System QA & Rollout",
    category: "IT Systems",
    role: "Program Support & Usability Tester · Impact Hub Lusaka",
    contribution:
      "Ran functional and usability tests, documented user-facing issues, supported infrastructure setup, and guided stakeholder onboarding.",
    status: "UNDP & Ministry of Mines",
    year: "2026",
    summary:
      "Testing, documentation, infrastructure setup, and onboarding for the Artisanal and Small-scale Mining digital system with UNDP and the Ministry of Mines.",
    problem:
      "Rolling out a national mining-sector digital system requires thorough usability validation and practical hands-on support for diverse stakeholders.",
    architecture:
      "Structured QA feedback loops documenting defects and UX friction points alongside local infrastructure readiness and technical navigation guidance.",
    impact:
      "Strengthened platform reliability and user experience in collaboration with UNDP and the Ministry of Mines and Minerals Development.",
    highlights: [
      "Executed functional and usability testing across real user workflows.",
      "Documented reproducible issues and guided stakeholder onboarding.",
    ],
    metrics: [
      { value: "UNDP", label: "& Ministry of Mines" },
      { value: "QA + Ops", label: "Testing & Onboarding" },
    ],
    tech: ["Usability Testing", "QA Documentation", "Onboarding", "Infrastructure"],
  },
];

export interface DesignWork {
  id: string;
  index: string;
  client: "Law Bridge Zambia" | "Zion Visuals";
  title: string;
  category: "Graphic Design";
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
    category: "Graphic Design",
    deliverable: "Social & Editorial Campaign",
    year: "2023–2024",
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
    category: "Graphic Design",
    deliverable: "Web UI & Editorial Systems",
    year: "2023–2024",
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
    category: "Graphic Design",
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
    category: "Graphic Design",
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
