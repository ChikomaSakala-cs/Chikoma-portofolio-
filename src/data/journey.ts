import { LINKS } from "./profile";

export interface JourneyNodeLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface JourneyNode {
  id: string;
  worldId: string;
  title: string;
  eyebrow: string;
  position: [number, number, number];
  sculpture:
    | "monolith"
    | "prism"
    | "arch"
    | "tower"
    | "beacon"
    | "disc"
    | "cluster"
    | "mast";
  summary: string;
  details: string[];
  tags: string[];
  statusNote?: string;
  previewSrc?: string;
  links?: JourneyNodeLink[];
}

export interface JourneyWorld {
  id: string;
  number: string;
  name: string;
  shortName: string;
  subtitle: string;
  theme: string;
  intro: string;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  palette: {
    sky: string;
    fog: string;
    ground: string;
    accent: string;
    structure: string;
    secondary: string;
  };
  nodes: JourneyNode[];
}

export const JOURNEY_WORLDS: JourneyWorld[] = [
  {
    id: "world-1",
    number: "01",
    name: "THE BEGINNING",
    shortName: "Origins",
    subtitle: "Matero, Lusaka — Early creativity, visual craft & first web work",
    theme: "Origins",
    intro:
      "Every engineering journey begins somewhere grounded. For Chikoma, it began in Matero, Lusaka—pairing visual design curiosity with practical digital tools.",
    cameraPos: [0, 5.2, 11.8],
    cameraTarget: [0, 1.0, 0],
    palette: {
      sky: "#EDE7DF",
      fog: "#EDE7DF",
      ground: "#DFD5C8",
      accent: "#B45309",
      structure: "#3F3A34",
      secondary: "#9C8B7A",
    },
    nodes: [
      {
        id: "w1-matero",
        worldId: "world-1",
        title: "Matero, Lusaka & Early Curiosity",
        eyebrow: "Origin",
        position: [-3.2, 0.9, 0.6],
        sculpture: "monolith",
        summary:
          "Growing up in Matero shaped a practical outlook on technology: tools should solve everyday problems clearly and work for real people.",
        details: [
          "Developed an early interest in how visual communication shapes understanding.",
          "Completed secondary education at Chunga High School (2020), including Mathematics and English.",
          "Chose computing to pair creativity with engineering discipline.",
        ],
        tags: ["Matero", "Lusaka", "Foundations"],
      },
      {
        id: "w1-zion",
        worldId: "world-1",
        title: "Zion Visuals & Visual Craft",
        eyebrow: "Jun 2021 – Present",
        position: [0, 1.0, -1.0],
        sculpture: "prism",
        summary:
          "Founded Zion Visuals to provide brand identity design, digital materials, and practical IT support for small businesses.",
        details: [
          "Built brand systems, stationery, and digital communication assets.",
          "Supported small-business workstations with maintenance and security updates.",
          "Learned to balance visual craft with real client reliability.",
        ],
        tags: ["Brand Identity", "Graphic Design", "IT Support"],
        links: [
          {
            label: "Behance Graphic Design",
            href: LINKS.behance,
            external: true,
          },
        ],
      },
      {
        id: "w1-lawbridge",
        worldId: "world-1",
        title: "Law Bridge Zambia",
        eyebrow: "May 2023 – Jan 2024",
        position: [3.2, 0.9, 0.6],
        sculpture: "arch",
        summary:
          "Volunteer Web Developer and Graphic Designer helping translate legal literacy into accessible web pages and digital campaigns.",
        details: [
          "Developed and maintained organizational web pages (HTML, CSS, JS, PHP/MySQL).",
          "Tested usability and resolved layout and performance issues.",
          "Designed campaigns contributing to 1M+ digital views.",
        ],
        tags: ["Web Dev", "Civic Tech", "Design"],
        links: [
          {
            label: "GitHub Repo",
            href: "https://github.com/Chikothe3rd/Law-Bridge-Zambia",
            external: true,
          },
          {
            label: "Behance Projects",
            href: LINKS.behance,
            external: true,
          },
        ],
      },
    ],
  },
  {
    id: "world-2",
    number: "02",
    name: "THE LEARNING GROUND",
    shortName: "Education",
    subtitle: "Cavendish University Zambia — Foundations, security & credentials",
    theme: "Education",
    intro:
      "Formal computing study turned practical curiosity into structured engineering knowledge—spanning algorithms, artificial intelligence, enterprise networking, and security.",
    cameraPos: [0, 5.4, 12.2],
    cameraTarget: [0, 1.2, 0],
    palette: {
      sky: "#E6E8EC",
      fog: "#E6E8EC",
      ground: "#D8DCE2",
      accent: "#1D4ED8",
      structure: "#272B33",
      secondary: "#8C95A3",
    },
    nodes: [
      {
        id: "w2-degree",
        worldId: "world-2",
        title: "Cavendish University · BSc Computing",
        eyebrow: "Awarded Oct 2026",
        position: [-3.1, 1.1, 0.4],
        sculpture: "arch",
        summary:
          "Bachelor of Science in Computing — Merit (GPA 3.8, subject to official transcript confirmation), ZAQA verified at NQF Level 7.",
        details: [
          "Balanced full-time computing studies with real-world IT support and software builds.",
          "Applied classroom theory directly to web, mining, and civic software projects.",
        ],
        tags: ["BSc Computing", "Merit", "NQF Level 7"],
        links: [
          { label: "Download CV", href: LINKS.cvUrl, external: true },
        ],
      },
      {
        id: "w2-coursework",
        worldId: "world-2",
        title: "Core Coursework & Foundations",
        eyebrow: "Technical Rigor",
        position: [0, 1.2, -1.2],
        sculpture: "monolith",
        summary:
          "Focused academic performance across engineering, AI, networking, and security fundamentals.",
        details: [
          "Data Structures & Algorithms (A+).",
          "Artificial Intelligence (A).",
          "Network Security & Cryptology (A).",
          "Enterprise Networking (A).",
        ],
        tags: ["DSA", "AI", "Network Security", "Networking"],
      },
      {
        id: "w2-certs",
        worldId: "world-2",
        title: "ICTAZ & Industry Certifications",
        eyebrow: "Verified Learning",
        position: [3.1, 1.0, 0.4],
        sculpture: "prism",
        summary:
          "Licentiate Member of ICTAZ backed by focused industry certificates in software development, IT support, SOC security, and design.",
        details: [
          "ICTAZ Licentiate Member (registered Nov 2026).",
          "Amazon Junior Software Developer Certificate.",
          "Microsoft IT Support Specialist Professional Certificate (6 courses).",
          "Cisco Security Operations Center (SOC) Course Certificate.",
          "Johns Hopkins University HTML, CSS & JavaScript Certificate.",
          "Adobe Graphic Designer Professional Certificate.",
        ],
        tags: ["ICTAZ", "Amazon", "Microsoft", "Cisco", "Adobe"],
      },
    ],
  },
  {
    id: "world-3",
    number: "03",
    name: "THE PROFESSIONAL WORLD",
    shortName: "Experience",
    subtitle: "Four real environments across civic, innovation & enterprise IT",
    theme: "Experience",
    intro:
      "Supporting real teams, live events, national digital platforms, and corporate networks built operational judgment alongside technical skill.",
    cameraPos: [0, 5.8, 12.8],
    cameraTarget: [0, 1.0, 0],
    palette: {
      sky: "#E3E6E8",
      fog: "#E3E6E8",
      ground: "#CFD5D9",
      accent: "#0F766E",
      structure: "#1F2933",
      secondary: "#7B8794",
    },
    nodes: [
      {
        id: "w3-lawbridge",
        worldId: "world-3",
        title: "Law Bridge Zambia",
        eyebrow: "May 2023 – Jan 2024 · Volunteer",
        position: [-4.0, 0.85, 0.9],
        sculpture: "monolith",
        summary:
          "Web Developer & Graphic Designer modernizing public web content and digital communications.",
        details: [
          "Built and maintained web pages customized from team requirements.",
          "Tested functionality, usability, display, and performance.",
          "Created digital materials supporting 1M+ campaign views.",
        ],
        tags: ["Web Dev", "Graphic Design", "Usability"],
      },
      {
        id: "w3-unyouth",
        worldId: "world-3",
        title: "UN Youth Chapter Cavendish",
        eyebrow: "Mar 2024 – Apr 2025 · Part-Time",
        position: [-1.4, 1.0, -0.9],
        sculpture: "beacon",
        summary:
          "Technical Support Officer managing communication software, networking, projectors, and live event AV.",
        details: [
          "Installed and tested communication tools for team operations.",
          "Troubleshot networking, projectors, and audiovisual gear during events.",
        ],
        tags: ["AV Systems", "Networking", "Event Support"],
      },
      {
        id: "w3-impacthub",
        worldId: "world-3",
        title: "Impact Hub Lusaka (LMS & ASM System)",
        eyebrow: "May 2025 – Apr 2026",
        position: [1.4, 1.15, -0.9],
        sculpture: "cluster",
        summary:
          "Two roles: IT & Communications Officer (LMS for 500+ users) and Program Support & Usability Tester on the ASM Digital System with UNDP & Ministry of Mines.",
        details: [
          "Contributed to design, deployment, testing, and documentation of an internal LMS.",
          "Tested ASM Digital System usability and logged defects for reliability.",
          "Guided stakeholder onboarding and local infrastructure setup.",
        ],
        tags: ["LMS", "UNDP", "Usability QA", "Onboarding"],
      },
      {
        id: "w3-quest",
        worldId: "world-3",
        title: "Quest Financial Services",
        eyebrow: "Jun 2026 – Nov 2026 · IT Assistant",
        position: [4.0, 1.35, 0.9],
        sculpture: "tower",
        summary:
          "Tier 1–2 enterprise ICT support spanning networking, patching, user access controls, backups, and workstation deployment.",
        details: [
          "Resolved hardware, software, printer, and peripheral faults across departments.",
          "Supported LAN/WAN, Wi-Fi, firewall, and connectivity troubleshooting.",
          "Assisted with patching, virus scanning, access permissions, backups, DR, and software testing.",
        ],
        tags: ["Tier 1–2 IT", "Networking", "Security", "Backups"],
      },
    ],
  },
  {
    id: "world-4",
    number: "04",
    name: "THE INNOVATION LAB",
    shortName: "Building",
    subtitle: "Six shipped tools, prototypes & hackathon engineering builds",
    theme: "Building",
    intro:
      "Where learning turns into working code—local-first tools for tax filing, mining exploration, offline safety inspections, CSV data quality, and telecom monitoring.",
    cameraPos: [0, 6.2, 13.6],
    cameraTarget: [0, 0.9, 0],
    palette: {
      sky: "#141619",
      fog: "#141619",
      ground: "#1C1F24",
      accent: "#D97706",
      structure: "#E4E4E7",
      secondary: "#52525B",
    },
    nodes: [
      {
        id: "w4-zra",
        worldId: "world-4",
        title: "Smart Invoice & Tax Validator",
        eyebrow: "ZRA-SMARTX · Live Tool",
        position: [-3.9, 0.9, -1.6],
        sculpture: "monolith",
        summary:
          "Validates XML, JSON, and CSV invoice bundles for TPIN, date, and VAT errors prior to ZRA submission with side-by-side deterministic fixes.",
        details: [
          "Runs locally in the browser with accept/reject fix controls.",
          "Covered by automated tests.",
        ],
        tags: ["React", "TypeScript", "Automated Tests"],
        previewSrc: "/projects/zra-smartx.svg",
        links: [
          {
            label: "Live App",
            href: "https://zra-smartx.vercel.app",
            external: true,
          },
          {
            label: "GitHub Repo",
            href: "https://github.com/Chikothe3rd/ZRA-SMARTX",
            external: true,
          },
        ],
      },
      {
        id: "w4-drillhole",
        worldId: "world-4",
        title: "Drillhole Explorer",
        eyebrow: "Mining & Data · Live Tool",
        position: [-1.3, 1.0, -2.5],
        sculpture: "disc",
        summary:
          "Validates collar, survey, and assay CSVs, computes borehole paths via minimum curvature, and draws plan/section SVG views.",
        details: [
          "Blank assay grades stay strictly missing—never coerced to zero.",
          "Zero server upload: runs 100% inside the browser.",
        ],
        tags: ["JavaScript", "SVG", "Minimum Curvature"],
        previewSrc: "/projects/drillhole-explorer.svg",
        links: [
          {
            label: "Live App",
            href: "https://drillhole-explorer-chikoma.vercel.app",
            external: true,
          },
          {
            label: "GitHub Repo",
            href: "https://github.com/Chikothe3rd/drillhole-explorer",
            external: true,
          },
        ],
      },
      {
        id: "w4-asm",
        worldId: "world-4",
        title: "ASM Safety Register",
        eyebrow: "Offline-First PWA · Live",
        position: [1.3, 1.0, -2.5],
        sculpture: "beacon",
        summary:
          "Offline safety inspection app for small-scale mining sites with weighted scoring and 3 hard-stop critical hazards.",
        details: [
          "Works without signal via sw.js service worker.",
          "Sorts sites by urgency and exports to CSV.",
        ],
        tags: ["JavaScript", "Service Worker", "Offline PWA"],
        previewSrc: "/projects/asm-safety.svg",
        links: [
          {
            label: "Live App",
            href: "https://asm-safety-register-chikoma.vercel.app",
            external: true,
          },
          {
            label: "GitHub Repo",
            href: "https://github.com/Chikothe3rd/asm-safety-register",
            external: true,
          },
        ],
      },
      {
        id: "w4-dqapi",
        worldId: "world-4",
        title: "Data Quality API",
        eyebrow: "Python & FastAPI · Live",
        position: [3.9, 0.9, -1.6],
        sculpture: "prism",
        summary:
          "CSV profiling service finding missing tokens, duplicates, malformed rows, type mismatches, casing drift, and median-based outliers.",
        details: [
          "Pure Python stdlib profiler decoupled from FastAPI.",
          "Streaming 2 MB upload limit guards server memory.",
        ],
        tags: ["Python", "FastAPI", "REST API"],
        previewSrc: "/projects/data-quality.svg",
        links: [
          {
            label: "Live App",
            href: "https://data-quality-api-chikoma.vercel.app",
            external: true,
          },
          {
            label: "GitHub Repo",
            href: "https://github.com/Chikothe3rd/data-quality-api",
            external: true,
          },
        ],
      },
      {
        id: "w4-infratower",
        worldId: "world-4",
        title: "Smart Tower Monitoring Platform",
        eyebrow: "INFRATEL & UNZA iHub Hackathon",
        position: [-2.1, 1.25, 1.7],
        sculpture: "mast",
        summary:
          "Single-pane NOC dashboard uniting live tower alerts, mapping, RBAC, SLA visibility, and a Python anomaly-detection service.",
        details: [
          "Flags fuel theft and equipment wear patterns.",
          "Designed to reduce operator alert fatigue.",
        ],
        tags: ["React", "Node.js", "PostgreSQL", "Python"],
        previewSrc: "/projects/infratower.svg",
        links: [
          {
            label: "GitHub Repo",
            href: "https://github.com/Chikothe3rd/InfraTowerUIP",
            external: true,
          },
        ],
      },
      {
        id: "w4-campus-agri",
        worldId: "world-4",
        title: "Campus Eats, AmaniYield & ECO-Sentinel",
        eyebrow: "Web Apps & Innovation",
        position: [2.1, 1.0, 1.7],
        sculpture: "cluster",
        summary:
          "Multi-role campus ordering (Campus Eats), climate-resilient AgriTech (AmaniYield), conservation software (ECO-Sentinel, PachiPanda Top 50), and BongoHive Green Code build.",
        details: [
          "Campus Eats: separate buyer, vendor, and runner dashboards.",
          "AmaniYield: low-bandwidth AI yield & market-access concept.",
          "ECO-Sentinel: Top 50 Innovator in Zambia.",
        ],
        tags: ["React", "Supabase", "AgriTech", "EcoTech"],
        links: [
          {
            label: "AmaniYield Live",
            href: "https://amani-yield.vercel.app",
            external: true,
          },
          {
            label: "Campus Eats Repo",
            href: "https://github.com/Chikothe3rd/Cuz-Campus-Eats",
            external: true,
          },
        ],
      },
    ],
  },
  {
    id: "world-5",
    number: "05",
    name: "THE FUTURE",
    shortName: "Vision",
    subtitle: "THE JOURNEY IS STILL BEING WRITTEN.",
    theme: "Vision",
    intro:
      "A look ahead at the skills, products, and ambitions currently in motion—distinct from completed work, grounded in continuous learning and African innovation.",
    cameraPos: [0, 6.0, 14.0],
    cameraTarget: [0, 1.6, -1.0],
    palette: {
      sky: "#0E1117",
      fog: "#161B26",
      ground: "#151922",
      accent: "#E07A5F",
      structure: "#2D3648",
      secondary: "#94A3B8",
    },
    nodes: [
      {
        id: "w5-mobile-products",
        worldId: "world-5",
        title: "Mobile Apps & Software Products",
        eyebrow: "Direction · In Progress",
        position: [-3.4, 1.25, 0.5],
        sculpture: "tower",
        statusNote: "Vision & Ongoing Learning",
        summary:
          "Growing from browser-based tools into cross-platform mobile applications and dependable software products designed for real connectivity conditions.",
        details: [
          "Building deeper fluency in mobile UX and offline-first sync.",
          "Shipping focused software products that solve specific local workflows.",
        ],
        tags: ["Mobile Dev", "Product Engineering", "Offline-First"],
      },
      {
        id: "w5-ai-security",
        worldId: "world-5",
        title: "Applied AI & Cybersecurity Engineering",
        eyebrow: "Direction · In Progress",
        position: [0, 1.6, -1.6],
        sculpture: "beacon",
        statusNote: "Vision & Ongoing Learning",
        summary:
          "Combining data-reliability discipline, applied AI engineering, and practical security operations to build software that is both intelligent and trustworthy.",
        details: [
          "Advancing from foundational AI coursework toward practical production ML pipelines.",
          "Deepening hands-on cybersecurity, access control, and telemetry monitoring.",
        ],
        tags: ["AI Engineering", "Cybersecurity", "Data Quality"],
      },
      {
        id: "w5-africa-impact",
        worldId: "world-5",
        title: "Digital Entrepreneurship for Africa",
        eyebrow: "Long-Term Ambition",
        position: [3.4, 1.25, 0.5],
        sculpture: "arch",
        statusNote: "Vision & Ongoing Learning",
        summary:
          "Contributing to resilient technology ecosystems across Zambia and Africa—across mining, agriculture, SME compliance, and education.",
        details: [
          "Open to graduate engineering roles, collaborations, and early-stage ventures.",
          "Focused on practical technology with measurable usefulness.",
        ],
        tags: ["Entrepreneurship", "Africa Tech", "Impact"],
        links: [
          { label: "Download CV", href: LINKS.cvUrl, external: true },
          { label: "Explore Projects", href: "/#work" },
          { label: "Contact Me", href: "/#contact" },
        ],
      },
    ],
  },
];

export const TOTAL_JOURNEY_NODES = JOURNEY_WORLDS.reduce(
  (sum, world) => sum + world.nodes.length,
  0
);
